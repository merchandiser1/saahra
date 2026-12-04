import { ACCESS_MAX_AGE } from "./jwt";

export const ACCESS_COOKIE = "saahra_access";
export const REFRESH_COOKIE = "saahra_refresh";

// httpOnly: JavaScript token ko padh nahi sakta
const base = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
};

export function setAuthCookies(res, accessToken, refreshToken, refreshMaxAge) {
  res.cookies.set(ACCESS_COOKIE, accessToken, { ...base, maxAge: ACCESS_MAX_AGE });
  res.cookies.set(REFRESH_COOKIE, refreshToken, { ...base, maxAge: refreshMaxAge });
  return res;
}

export function clearAuthCookies(res) {
  res.cookies.set(ACCESS_COOKIE, "", { ...base, maxAge: 0 });
  res.cookies.set(REFRESH_COOKIE, "", { ...base, maxAge: 0 });
  return res;
}