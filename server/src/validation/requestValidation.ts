import { HttpError } from "../utils/HttpError.js";

export interface SignupInput {
  email: string;
  password: string;
  name: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface CreateNoteInput {
  title: string;
  content: string;
  category: string;
}

export interface UpdateNoteInput {
  title?: string;
  content?: string;
  category?: string;
  favorite?: boolean;
  archived?: boolean;
}

function asObject(value: unknown): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new HttpError(400, "Request body must be a JSON object.");
  }
  return value as Record<string, unknown>;
}

function validEmail(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const email = value.trim();
  return email.length > 0 && email.length <= 191 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validateSignupBody(value: unknown): SignupInput {
  const body = asObject(value);
  if (!validEmail(body.email)) {
    throw new HttpError(400, "A valid email address of at most 191 characters is required.");
  }
  if (typeof body.password !== "string" || body.password.length < 8 || body.password.length > 128) {
    throw new HttpError(400, "Password must be between 8 and 128 characters.");
  }
  if (typeof body.name !== "string" || !body.name.trim() || body.name.trim().length > 191) {
    throw new HttpError(400, "Name must contain between 1 and 191 characters.");
  }
  return {
    email: body.email.trim().toLowerCase(),
    password: body.password,
    name: body.name.trim(),
  };
}

export function validateLoginBody(value: unknown): LoginInput {
  const body = asObject(value);
  if (!validEmail(body.email)) {
    throw new HttpError(400, "A valid email address is required.");
  }
  if (typeof body.password !== "string" || !body.password || body.password.length > 128) {
    throw new HttpError(400, "A valid password is required.");
  }
  return { email: body.email.trim().toLowerCase(), password: body.password };
}

export function validateCreateNoteBody(value: unknown): CreateNoteInput {
  const body = asObject(value);
  if (typeof body.title !== "string" || !body.title.trim() || body.title.trim().length > 191) {
    throw new HttpError(400, "Title must contain between 1 and 191 characters.");
  }
  if (typeof body.content !== "string" || Buffer.byteLength(body.content, "utf8") > 65535) {
    throw new HttpError(400, "Content must be text and fit within the database TEXT limit.");
  }
  const category = body.category === undefined ? "General" : body.category;
  if (typeof category !== "string" || !category.trim() || category.trim().length > 191) {
    throw new HttpError(400, "Category must contain between 1 and 191 characters.");
  }
  const allowed = new Set(["title", "content", "category"]);
  if (Object.keys(body).some((key) => !allowed.has(key))) {
    throw new HttpError(400, "Request contains unsupported note fields.");
  }
  return { title: body.title.trim(), content: body.content, category: category.trim() };
}

export function validateUpdateNoteBody(value: unknown): UpdateNoteInput {
  const body = asObject(value);
  const allowed = new Set(["title", "content", "category", "favorite", "archived"]);
  const keys = Object.keys(body);
  if (keys.length === 0 || keys.some((key) => !allowed.has(key))) {
    throw new HttpError(400, "Provide at least one supported editable note field.");
  }

  const update: UpdateNoteInput = {};
  if ("title" in body) {
    if (typeof body.title !== "string" || !body.title.trim() || body.title.trim().length > 191) {
      throw new HttpError(400, "Title must contain between 1 and 191 characters.");
    }
    update.title = body.title.trim();
  }
  if ("content" in body) {
    if (typeof body.content !== "string" || Buffer.byteLength(body.content, "utf8") > 65535) {
      throw new HttpError(400, "Content must be text and fit within the database TEXT limit.");
    }
    update.content = body.content;
  }
  if ("category" in body) {
    if (typeof body.category !== "string" || !body.category.trim() || body.category.trim().length > 191) {
      throw new HttpError(400, "Category must contain between 1 and 191 characters.");
    }
    update.category = body.category.trim();
  }
  if ("favorite" in body) {
    if (typeof body.favorite !== "boolean") throw new HttpError(400, "Favorite must be a boolean.");
    update.favorite = body.favorite;
  }
  if ("archived" in body) {
    if (typeof body.archived !== "boolean") throw new HttpError(400, "Archived must be a boolean.");
    update.archived = body.archived;
  }
  return update;
}
