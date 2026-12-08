import * as z from "zod/v4";
import * as mongo from "mongodb";
import { UserAuthSchema } from "./authentication.ts";

export const LinkedUserAuthSchema = z.object({
  ...UserAuthSchema.shape,
  profile: z.instanceof(mongo.ObjectId),
});
export type LinkedUserAuthSchema = typeof LinkedUserAuthSchema;
