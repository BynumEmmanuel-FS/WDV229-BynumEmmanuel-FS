import * as z from "zod/v4";

export function defineRouteSchema<
  Input extends z.ZodType | undefined,
  Output extends z.ZodType,
>(schemas: { output: Output }): { output: Output };
export function defineRouteSchema<
  Input extends z.ZodType | undefined,
  Output extends z.ZodType,
>(schemas: { input: Input; output: Output }): { input: Input; output: Output };
export function defineRouteSchema<
  Input extends z.ZodType | undefined,
  Output extends z.ZodType,
>(schemas: { input?: Input; output: Output }) {
  return schemas;
}
