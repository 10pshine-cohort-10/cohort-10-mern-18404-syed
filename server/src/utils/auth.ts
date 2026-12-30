import { createHmac, randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { env } from "../config/env.js";

const scrypt = promisify(scryptCallback);

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  const key = (await scrypt(password, salt, 64)) as Buffer;
  return salt + ":" + key.toString("hex");
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  try {
    const separator = stored.indexOf(":");
    if (separator <= 0) return false;
    const salt = stored.slice(0, separator);
    const hash = stored.slice(separator + 1);
    if (!/^[a-f0-9]{128}$/i.test(hash)) return false;
    const key = (await scrypt(password, salt, 64)) as Buffer;
    const expected = Buffer.from(hash, "hex");
    return expected.length === key.length && timingSafeEqual(expected, key);
  } catch {
    return false;
  }
}

export function signToken(userId: string): string {
  const payload = Buffer.from(
    JSON.stringify({ sub: userId, exp: Date.now() + 86400000 }),
  ).toString("base64url");
  const signature = createHmac("sha256", env.JWT_SECRET).update(payload).digest("base64url");
  return payload + "." + signature;
}

export function readToken(token: string): string | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 2 || !parts[0] || !parts[1]) return null;

    const [payload, signature] = parts;
    const expected = createHmac("sha256", env.JWT_SECRET).update(payload).digest();
    const received = Buffer.from(signature, "base64url");
    if (received.length !== expected.length || !timingSafeEqual(received, expected)) return null;

    const data: unknown = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (
      typeof data !== "object" ||
      data === null ||
      !("sub" in data) ||
      typeof data.sub !== "string" ||
      !data.sub ||
      !("exp" in data) ||
      typeof data.exp !== "number" ||
      !Number.isFinite(data.exp) ||
      data.exp <= Date.now()
    ) {
      return null;
    }
    return data.sub;
  } catch {
    return null;
  }
}
