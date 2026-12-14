import * as z from "zod/v4";

export const CarsXESpecsResponseSchema = z.object({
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
export type CarsXESpecsResponseSchema = typeof CarsXESpecsResponseSchema;

export const CarsXEYearMakeModelResponseSchema = z.object({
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
export type CarsXEYearMakeModelResponseSchema =
  typeof CarsXEYearMakeModelResponseSchema;
