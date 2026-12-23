import { Router } from "express";
import { prisma } from "../data/prisma.js";
import { requireAuth } from "../middleware/auth.js";
import { HttpError } from "../utils/HttpError.js";
import { validateCreateNoteBody, validateUpdateNoteBody } from "../validation/requestValidation.js";

const router = Router();
router.use(requireAuth);

router.get("/", async (req, res, next) => {
  try {
    const notes = await prisma.note.findMany({
      where: { ownerId: req.userId },
      orderBy: { updatedAt: "desc" },
    });
    res.json({ success: true, data: notes });
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const input = validateCreateNoteBody(req.body);
    const note = await prisma.note.create({
      data: { ...input, ownerId: req.userId! },
    });
    res.status(201).json({ success: true, data: note });
  } catch (error) {
    next(error);
  }
});

router.patch("/:id", async (req, res, next) => {
  try {
    const data = validateUpdateNoteBody(req.body);
    const result = await prisma.note.updateMany({
      where: { id: req.params.id, ownerId: req.userId },
      data,
    });
    if (result.count === 0) throw new HttpError(404, "Note not found.");

    const note = await prisma.note.findFirst({
      where: { id: req.params.id, ownerId: req.userId },
    });
    if (!note) throw new HttpError(404, "Note not found.");
    res.json({ success: true, data: note });
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const result = await prisma.note.deleteMany({
      where: { id: req.params.id, ownerId: req.userId },
    });
    if (result.count === 0) throw new HttpError(404, "Note not found.");
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

export default router;
