import * as z from "zod/v4";

export const SpecsData = z.object({
  attributes: z.looseObject({
    year: z.coerce.number(),
    make: z.string().nonempty(),
    model: z.string().nonempty(),
    trim: z.string().nonempty(),
  }),
  equipment: z.record(
    z.coerce.string(),
    z.union([z.string(), z.array(z.string())]),
  ),
  colors: z.array(
    z.object({
      category: z.string(),
      name: z.string(),
    }),
  ),
});

export const YearMakeModelData = z.object({
  trimOptions: z.array(
    z.object({
      year: z.number(),
      make: z.string(),
      model: z.string(),
      trim: z.string(),
      name: z.string(),
    }),
  ),
});
