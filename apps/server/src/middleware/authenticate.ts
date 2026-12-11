import { AuthCookieSchema } from "@repo/shared/schemas/authentication.ts";
import type { NextFunction, Request, Response } from "express";

export function authenticate(req: Request, res: Response, next: NextFunction) {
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

export async function getUser(
  req: Request,
  res: Response,
): Promise<string | undefined> {
  if ("user" in req) {
    const parsed = await AuthCookieSchema.safeParseAsync(req.user);
    if (parsed.success) return parsed.data.email;

    res.clearCookie(process.env.AUTH_COOKIE_KEY!);
    res.status(401).send("User not authenticated");
  }

  res.status(401).send("User not authenticated");
}
