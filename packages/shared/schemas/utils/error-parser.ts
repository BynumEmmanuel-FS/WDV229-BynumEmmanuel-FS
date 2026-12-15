import * as z from "zod/v4";

export function parseErrors(errors: z.ZodError) {
  const flattened: Record<PropertyKey, string> = {};
  z.treeifyError(errors, (issue) => {
    const path = issue.path.at(0);
    if (path) flattened[path] = issue.message;
  });
  return flattened;
}
