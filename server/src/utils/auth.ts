import { createHmac, randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { env } from "../config/env.js";
const scrypt = promisify(scryptCallback);
export async function hashPassword(password: string) { const salt = randomBytes(16).toString("hex"); const key = await scrypt(password, salt, 64) as Buffer; return `${salt}:${key.toString("hex")}`; }
export async function verifyPassword(password: string, stored: string) { const [salt, hash] = stored.split(":"); if (!salt || !hash) return false; const key = await scrypt(password, salt, 64) as Buffer; const expected = Buffer.from(hash, "hex"); return expected.length === key.length && timingSafeEqual(expected, key); }
export function signToken(userId: string) { const payload = Buffer.from(JSON.stringify({ sub: userId, exp: Date.now() + 86400000 })).toString("base64url"); const sig = createHmac("sha256", env.JWT_SECRET).update(payload).digest("base64url"); return `${payload}.${sig}`; }
export function readToken(token: string) { const [payload, sig] = token.split("."); if (!payload || !sig) return null; const expected = createHmac("sha256", env.JWT_SECRET).update(payload).digest("base64url"); if (sig !== expected) return null; const data = JSON.parse(Buffer.from(payload, "base64url").toString()) as { sub?: string; exp?: number }; return data.sub && data.exp && data.exp > Date.now() ? data.sub : null; }
