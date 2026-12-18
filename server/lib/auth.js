import jwt from "jsonwebtoken";
import { httpError } from "./util.js";

export const COOKIE = "psh_admin";
const MAX_AGE_S = 60 * 60 * 24 * 7; // 7 days

function secret() {
  const s = process.env.JWT_SECRET;
  if (s && s.length >= 16) return s;
  if (process.env.NODE_ENV === "production" || process.env.VERCEL) {
    throw httpError(503, "JWT_SECRET is not configured (at least 16 characters).");
  }
  return "dev-only-secret-change-me";
}

export function setSession(res, user) {
  const token = jwt.sign({ sub: String(user._id), email: user.email }, secret(), { expiresIn: MAX_AGE_S });
  res.cookie(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: Boolean(process.env.VERCEL) || process.env.NODE_ENV === "production",
    maxAge: MAX_AGE_S * 1000,
    path: "/",
  });
}

export function clearSession(res) {
  res.clearCookie(COOKIE, { path: "/" });
}

export function requireAuth(req, _res, next) {
  try {
    const token = req.cookies?.[COOKIE];
    if (!token) throw httpError(401, "Please log in.");
    req.user = jwt.verify(token, secret());
    next();
  } catch (err) {
    next(err.status ? err : httpError(401, "Your session has expired. Please log in again."));
  }
}
