import type { RequestHandler } from "express";
import { HttpError } from "../utils/HttpError.js";
import { readToken } from "../utils/auth.js";
declare global { namespace Express { interface Request { userId?: string } } }
export const requireAuth: RequestHandler = (req, _res, next) => { const header = req.header("authorization"); const userId = header?.startsWith("Bearer ") ? readToken(header.slice(7)) : null; if (!userId) return next(new HttpError(401, "Authentication required.")); req.userId = userId; next(); };
