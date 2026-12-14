import * as z from "zod/v4";

export function parseErrors<Schema extends z.ZodObject = z.ZodObject>(
  errors: z.ZodError<z.infer<Schema>>,
): Partial<Record<keyof z.infer<Schema>, string>> {
  const flattened: Record<PropertyKey, string> = {};
  z.treeifyError(errors, (issue) => {
    const path = issue.path.at(0);
    if (path) flattened[path] = issue.message;
  });
  return flattened;
}
