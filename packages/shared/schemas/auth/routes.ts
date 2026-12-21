import * as z from "zod/v4";
import { defineRouteSchema } from "../utils/types.ts";
import { ProfileSchema, UserSchema } from "./data.ts";

export const AuthRoute = defineRouteSchema({
  input: z.object({
    username: z.string().nonempty("Username Required"),
    password: z.string().nonempty("Password Required"),
  }),
  output: z.object({
    message: z.string().nonempty(),
    user: ProfileSchema,
  }),
});

export const RegisterRoute = defineRouteSchema({
  input: z
    .object({
      confirmPassword: z.coerce.string(),
    })
    .extend(ProfileSchema.shape)
    .extend(UserSchema.shape)
    .refine(({ password, confirmPassword }) => confirmPassword === password, {
      error: "Password does not match",
      path: ["confirmPassword"],
    }),
  output: z.string().nonempty(),
});

export const GetAuthRoute = defineRouteSchema({
  output: ProfileSchema,
});

export const PostAuthRoute = defineRouteSchema({
  input: z
    .object({
      confirmPassword: z.coerce.string(),
    })
    .extend(ProfileSchema.shape)
    .extend(UserSchema.shape)
    .refine(({ password, confirmPassword }) => confirmPassword === password, {
      error: "Password does not match",
      path: ["confirmPassword"],
    }),
  output: z.string().nonempty(),
});
