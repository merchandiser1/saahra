import crypto from "crypto";
import jwt from "jsonwebtoken";

export const ACCESS_MAX_AGE = 15 * 60; // session token: 15 minute
export const REFRESH_MAX_AGE = Number(process.env.JWT_REFRESH_DAYS || 7) * 24 * 60 * 60; // refresh token: 7 din

function secret(name) {
  const value = process.env[name];
  if (!value || value.length < 32 || value.startsWith("PASTE_")) {
    throw new Error(`${name} .env.local me set karo (kam se kam 32 characters)`);
  }
  return value;
}

export const signAccessToken = (userId) =>
  jwt.sign({ sub: String(userId) }, secret("JWT_ACCESS_SECRET"), { expiresIn: ACCESS_MAX_AGE });

// expiresAt login ke waqt fix hota hai, refresh karne par aage nahi badhta
export const signRefreshToken = (userId, expiresAt) =>
  jwt.sign(
    { sub: String(userId), jti: crypto.randomUUID(), exp: expiresAt },
    secret("JWT_REFRESH_SECRET")
  );

function verify(token, name) {
  const key = secret(name);
  try {
    return jwt.verify(token, key, { algorithms: ["HS256"] });
  } catch {
    return null;
  }
}

export const verifyAccessToken = (token) => verify(token, "JWT_ACCESS_SECRET");
export const verifyRefreshToken = (token) => verify(token, "JWT_REFRESH_SECRET");

export const sha256 = (value) => crypto.createHash("sha256").update(value).digest("hex");

export const hashCode = (code) =>
  crypto.createHmac("sha256", secret("JWT_REFRESH_SECRET")).update(code).digest("hex");