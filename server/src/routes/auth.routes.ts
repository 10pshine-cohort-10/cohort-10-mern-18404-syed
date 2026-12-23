import { Prisma } from "../generated/prisma/client.js";
import { Router } from "express";
import { prisma } from "../data/prisma.js";
import { requireAuth } from "../middleware/auth.js";
import { HttpError } from "../utils/HttpError.js";
import { hashPassword, signToken, verifyPassword } from "../utils/auth.js";
import { validateLoginBody, validateSignupBody } from "../validation/requestValidation.js";

const router = Router();

function isUniqueConstraintError(error: unknown): boolean {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";
}

router.post("/signup", async (req, res, next) => {
  try {
    const input = validateSignupBody(req.body);
    const existing = await prisma.user.findUnique({ where: { email: input.email } });
    if (existing) throw new HttpError(409, "Email is already registered.");

    const user = await prisma.user.create({
      data: {
        email: input.email,
        name: input.name,
        passwordHash: await hashPassword(input.password),
      },
    });
    res.status(201).json({
      success: true,
      data: {
        user: { id: user.id, email: user.email, name: user.name },
        token: signToken(user.id),
      },
    });
  } catch (error) {
    next(isUniqueConstraintError(error) ? new HttpError(409, "Email is already registered.") : error);
  }
});

router.post("/login", async (req, res, next) => {
  try {
    const input = validateLoginBody(req.body);
    const user = await prisma.user.findUnique({ where: { email: input.email } });
    if (!user || !(await verifyPassword(input.password, user.passwordHash))) {
      throw new HttpError(401, "Invalid email or password.");
    }
    res.json({
      success: true,
      data: {
        user: { id: user.id, email: user.email, name: user.name },
        token: signToken(user.id),
      },
    });
  } catch (error) {
    next(error);
  }
});

router.post("/logout", requireAuth, (_req, res) => {
  res.json({
    success: true,
    message: "Logged out. The client must discard this token; copied tokens remain valid until expiry.",
  });
});

export default router;
