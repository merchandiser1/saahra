import crypto from "crypto";
import bcrypt from "bcryptjs";
import { NextResponse, after } from "next/server";
import { cookies } from "next/headers";
import { connectDB } from "../lib/connection/mongodb";
import User from "../model/User";
import {
  signAccessToken,
  signRefreshToken,
  verifyAccessToken,
  verifyRefreshToken,
  sha256,
  hashCode,
  REFRESH_MAX_AGE,
} from "../lib/auth/jwt";
import { ACCESS_COOKIE, REFRESH_COOKIE, setAuthCookies, clearAuthCookies } from "../lib/auth/cookies";
import {
  validateUsername,
  validateEmail,
  validatePassword,
  validateConfirm,
  validateCode,
} from "../lib/auth/validation";
import { sendWelcomeMail, sendResetCodeMail } from "../lib/mail/mailer";

const MAX_SESSIONS = 5;
const MINUTE = 60 * 1000;

const reply = (message, status = 200, extra = {}) =>
  NextResponse.json({ success: status < 400, message, ...extra }, { status });

// Sirf string lo, object bhej kar query injection na ho sake
const str = (v) => (typeof v === "string" ? v : "");

const publicUser = (u) => ({ id: String(u._id), username: u.username, email: u.email });

async function readBody(req) {
  if (!req.headers.get("content-type")?.includes("application/json")) return null;
  try {
    const body = await req.json();
    return body && typeof body === "object" ? body : null;
  } catch {
    return null;
  }
}

// Har controller ke liye common error handling
const handle = (fn) => async (req) => {
  try {
    return await fn(req);
  } catch (err) {
    // Next.js ke internal errors ko aage jaane do
    if (err?.digest) throw err;
    console.error("AUTH ERROR:", err);
    return reply("Something went wrong. Please try again.", 500);
  }
};

// expiresAt sirf refresh ke waqt aata hai, taaki 7 din ki limit aage na badhe
async function startSession(res, userId, oldHash, expiresAt) {
  const now = Math.floor(Date.now() / 1000);
  const refreshExpiresAt = expiresAt || now + REFRESH_MAX_AGE;

  const accessToken = signAccessToken(userId);
  const refreshToken = signRefreshToken(userId, refreshExpiresAt);

  if (oldHash) await User.updateOne({ _id: userId }, { $pull: { refreshTokens: oldHash } });
  await User.updateOne(
    { _id: userId },
    { $push: { refreshTokens: { $each: [sha256(refreshToken)], $slice: -MAX_SESSIONS } } }
  );

  return setAuthCookies(res, accessToken, refreshToken, refreshExpiresAt - now);
}

/* ---------------- SIGNUP ---------------- */
export const signup = handle(async (req) => {
  const body = await readBody(req);
  if (!body) return reply("Invalid request.", 400);

  const username = str(body.username).trim().toLowerCase();
  const email = str(body.email).trim().toLowerCase();
  const password = str(body.password);
  const confirm = str(body.confirm);

  const error =
    validateUsername(username) ||
    validateEmail(email) ||
    validatePassword(password) ||
    validateConfirm(password, confirm);
  if (error) return reply(error, 400);

  await connectDB();
  await User.init(); // unique index pakka bane

  const existing = await User.findOne({ $or: [{ email }, { username }] });
  if (existing) {
    return reply(existing.email === email ? "Email is already registered." : "Username is already taken.", 409);
  }

  try {
    await User.create({ username, email, password: await bcrypt.hash(password, 12) });
  } catch (err) {
    if (err.code === 11000) return reply("Email or username is already registered.", 409);
    throw err;
  }

  return reply("Account created. Please log in.", 201);
});

/* ---------------- LOGIN ---------------- */
export const login = handle(async (req) => {
  const body = await readBody(req);
  if (!body) return reply("Invalid request.", 400);

  const identifier = str(body.identifier).trim().toLowerCase();
  const password = str(body.password);
  if (!identifier || !password) return reply("Please enter your email/username and password.", 400);

  await connectDB();
  const user = await User.findOne(
    identifier.includes("@") ? { email: identifier } : { username: identifier }
  ).select("+password +loginAttempts +lockUntil");

  if (!user) return reply("Invalid email/username or password.", 401);

  if (user.lockUntil && user.lockUntil > new Date()) {
    return reply("Too many wrong attempts. Try again after 15 minutes.", 429);
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    const updated = await User.findByIdAndUpdate(
      user._id,
      { $inc: { loginAttempts: 1 } },
      { returnDocument: "after" }
    ).select("+loginAttempts");
    if (updated.loginAttempts >= 5) {
      await User.updateOne(
        { _id: user._id },
        { loginAttempts: 0, lockUntil: new Date(Date.now() + 15 * MINUTE) }
      );
    }
    return reply("Invalid email/username or password.", 401);
  }

  await User.updateOne({ _id: user._id }, { $set: { loginAttempts: 0 }, $unset: { lockUntil: 1 } });

  // Har login par welcome mail. after() se user ko wait nahi karna padta
  after(async () => {
    try {
      await sendWelcomeMail(user.email, user.username);
    } catch (err) {
      console.error("WELCOME MAIL ERROR:", err.message);
    }
  });

  return startSession(reply("Login successful.", 200, { user: publicUser(user) }), user._id);
});

/* ---------------- CURRENT USER ---------------- */
export const me = handle(async () => {
  const token = (await cookies()).get(ACCESS_COOKIE)?.value;
  const payload = token && verifyAccessToken(token);
  if (!payload) return reply("Not logged in.", 401);

  await connectDB();
  const user = await User.findById(payload.sub);
  if (!user) return reply("Not logged in.", 401);

  return reply("OK", 200, { user: publicUser(user) });
});

/* ---------------- REFRESH ---------------- */
export const refresh = handle(async () => {
  const token = (await cookies()).get(REFRESH_COOKIE)?.value;
  const payload = token && verifyRefreshToken(token);
  if (!payload) return clearAuthCookies(reply("Session expired. Please log in.", 401));

  await connectDB();
  const oldHash = sha256(token);
  const user = await User.findOne({ _id: payload.sub, refreshTokens: oldHash });
  if (!user) return clearAuthCookies(reply("Session expired. Please log in.", 401));

  // Purani expiry hi aage jati hai
  return startSession(
    reply("Session refreshed.", 200, { user: publicUser(user) }),
    user._id,
    oldHash,
    payload.exp
  );
});

/* ---------------- LOGOUT ---------------- */
export const logout = handle(async () => {
  const token = (await cookies()).get(REFRESH_COOKIE)?.value;
  const payload = token && verifyRefreshToken(token);

  if (payload) {
    await connectDB();
    await User.updateOne({ _id: payload.sub }, { $pull: { refreshTokens: sha256(token) } });
  }
  return clearAuthCookies(reply("Logged out."));
});

/* ---------------- FORGOT PASSWORD ---------------- */
export const forgotPassword = handle(async (req) => {
  const body = await readBody(req);
  if (!body) return reply("Invalid request.", 400);

  const email = str(body.email).trim().toLowerCase();
  const error = validateEmail(email);
  if (error) return reply(error, 400);

  // Same message har case me, taaki koi pata na kar sake kaun si email registered hai
  const message = "If this email is registered, a 6-digit code has been sent to it.";

  await connectDB();
  const user = await User.findOne({ email }).select("+resetLastSentAt +resetWindowStart +resetSendCount");
  if (!user) return reply(message);

  const now = Date.now();
  const newWindow = !user.resetWindowStart || now - user.resetWindowStart.getTime() > 60 * MINUTE;
  const tooSoon = user.resetLastSentAt && now - user.resetLastSentAt.getTime() < MINUTE;
  if (tooSoon || (!newWindow && user.resetSendCount >= 5)) return reply(message);

  const code = String(crypto.randomInt(0, 1000000)).padStart(6, "0");
  await User.updateOne(
    { _id: user._id },
    {
      resetCodeHash: hashCode(code),
      resetCodeExpires: new Date(now + 10 * MINUTE),
      resetCodeAttempts: 0,
      resetLastSentAt: new Date(now),
      resetWindowStart: newWindow ? new Date(now) : user.resetWindowStart,
      resetSendCount: newWindow ? 1 : user.resetSendCount + 1,
    }
  );

  after(async () => {
    try {
      await sendResetCodeMail(email, code);
    } catch (err) {
      console.error("RESET MAIL ERROR:", err.message);
    }
  });

  return reply(message);
});

/* ---------------- RESET PASSWORD ---------------- */
export const resetPassword = handle(async (req) => {
  const body = await readBody(req);
  if (!body) return reply("Invalid request.", 400);

  const email = str(body.email).trim().toLowerCase();
  const code = str(body.code).trim();
  const password = str(body.password);
  const confirm = str(body.confirm);

  const error =
    validateEmail(email) || validateCode(code) || validatePassword(password) || validateConfirm(password, confirm);
  if (error) return reply(error, 400);

  await connectDB();

  // Pehle attempt count badhao (max 5), phir code check karo
  const user = await User.findOneAndUpdate(
    { email, resetCodeExpires: { $gt: new Date() }, resetCodeAttempts: { $lt: 5 } },
    { $inc: { resetCodeAttempts: 1 } },
    { returnDocument: "after" }
  ).select("+resetCodeHash");

  if (!user || user.resetCodeHash !== hashCode(code)) {
    return reply("Invalid or expired code.", 400);
  }

  // Code ek hi baar use ho. Saare purane sessions bhi logout
  const result = await User.updateOne(
    { _id: user._id, resetCodeHash: user.resetCodeHash },
    {
      $set: { password: await bcrypt.hash(password, 12), refreshTokens: [], loginAttempts: 0 },
      $unset: { resetCodeHash: 1, resetCodeExpires: 1, lockUntil: 1 },
    }
  );
  if (!result.modifiedCount) return reply("Invalid or expired code.", 400);

  return clearAuthCookies(reply("Password changed. Please log in with your new password."));
});