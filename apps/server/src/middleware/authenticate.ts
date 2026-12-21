import { AuthCookieSchema } from "@repo/shared/schemas/auth/data.ts";
import * as z from "zod/v4";
import type { NextFunction, Request, Response } from "express";

export async function authenticate(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const cookie = req.cookies[process.env.AUTH_COOKIE_KEY!];

  if (!cookie || !cookie.email) {
    return res.status(401).send("User Not Authenticated");
  }
  res.cookie(process.env.AUTH_COOKIE_KEY!, cookie, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 1000 * 60 * 15,
  });

  (req as Request & { user: string }).user = cookie;
  next();
}

export function createCookie<T>(res: Response, cookie: T) {
  res.cookie(process.env.AUTH_COOKIE_KEY!, cookie, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 1000 * 60 * 15,
  });
}

export async function authCookie(
  req: Request,
  res: Response,
): Promise<z.infer<typeof AuthCookieSchema>> {
  if (!("user" in req)) {
    res.status(401).send("User Not Authenticated");
    throw new Error("User Not Authenticated");
  }

  try {
    return AuthCookieSchema.parseAsync(req.user);
  } catch {
    res.clearCookie(process.env.AUTH_COOKIE_KEY!);
    res.status(401).send("User Not Authenticated");
    throw new Error("User Not Authenticated");
  }
}

export async function getUser(req: Request, res: Response): Promise<string> {
  if ("user" in req) {
    const parsed = await AuthCookieSchema.safeParseAsync(req.user);
    if (parsed.success) return parsed.data.email;

    res.clearCookie(process.env.AUTH_COOKIE_KEY!);
  }

  res.status(401).send("User not authenticated");
  throw new Error("User not authenticated");
}
