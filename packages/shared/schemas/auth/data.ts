import * as z from "zod/v4";

export const UsernameSchema = z
  .string()
  .regex(
    /^[a-zA-Z][a-zA-Z0-9_]{4,15}$/,
    "Must must start with letter and contain 5-15 characters",
  );

export const UserSchema = z.object({
  email: z.email("Invalid email format"),
  username: UsernameSchema,
  password: z.string(),
});

export const ProfileSchema = z.object({
  firstname: z
    .string("First Name must be aphabetical")
    .min(2, "First Name must be at least 2 characters"),
  lastname: z
    .string("Last Name must be aphabetical")
    .min(2, "Last Name must have at least 2 characters"),
  email: z.email("Invalid email format"),
  phone: z.coerce
    .string()
    .trim()
    .regex(/[0-9]{10}/, "Invalid phone number")
    .transform((val) => (val === "" ? undefined : val))
    .nullish(),
});

export const AuthCookieSchema = z.object({
  email: z.email(),
});
