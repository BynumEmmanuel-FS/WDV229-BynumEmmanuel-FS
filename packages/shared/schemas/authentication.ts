import * as z from "zod/v4";

export const UsernameSchema = z
  .string()
  .regex(
    /^[a-zA-Z][a-zA-Z0-9_]{4,15}$/,
    "Must must start with letter and contain 5-15 characters",
  );
export type UsernameSchema = typeof UsernameSchema;

export const UserAuthSchema = z.object({
  email: z.email("Invalid email format"),
  username: UsernameSchema,
  password: z.string(),
});
export type UserAuthSchema = typeof UserAuthSchema;

export const AuthCookieSchema = z.object({
  email: z.email(),
});
export type AuthCookieSchema = typeof AuthCookieSchema;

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
    .optional()
    .or(z.literal("").transform((val) => undefined)),
});
export type ProfileSchema = typeof ProfileSchema;

export const AuthFormSchema = z.object({
  username: z.string("Invalid Username"),
  password: z.coerce
    .string("Invalid Password")
    .nonempty("Cannot have empty password"),
});
export type AuthFormSchema = typeof AuthFormSchema;

export const AuthRegistrationFormSchema = z
  .object({
    ...UserAuthSchema.shape,
    ...ProfileSchema.shape,
    confirmPassword: z.coerce.string(),
  })
  .refine(({ password, confirmPassword }) => confirmPassword === password, {
    error: "Password does not match",
    path: ["confirmPassword"],
  });
export type AuthRegistrationFormSchema = typeof AuthRegistrationFormSchema;

export const ChangeUsernameFormSchema = z.object({
  username: UsernameSchema,
});
export type ChangeUsernameFormSchema = typeof ChangeUsernameFormSchema;

export const ChangePasswordFormSchema = z
  .object({
    oldPassword: z.string(),
    newPassword: z.string(),
    newPasswordConfirm: z.string(),
  })
  .refine(
    ({ newPassword, newPasswordConfirm }) => newPassword === newPasswordConfirm,
    {
      error: "Passwords must match",
      path: ["newPasswordConfirm"],
    },
  );
export type ChangePasswordFormSchema = typeof ChangePasswordFormSchema;
