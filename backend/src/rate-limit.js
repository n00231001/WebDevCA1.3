import { rateLimit } from "express-rate-limit";

// Limits how many upload requests one IP address can make in a minute.
export const filesRateLimit = rateLimit({
  windowMs: 60 * 1000,
  limit: Number(process.env.FILES_RATE_LIMIT) || 5,
  message: { error: "Too many uploads. Please try again later." },
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

// Limits how many login attempts one IP address can make in a minute.
export const loginRateLimit = rateLimit({
  windowMs: 60 * 1000,
  limit: Number(process.env.LOGIN_RATE_LIMIT) || 5,
  message: { error: "Too many login attempts. Please try again later." },
  standardHeaders: "draft-8",
  legacyHeaders: false,
});