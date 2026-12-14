import * as z from "zod/v4";

export const VINSchema = z
  .string("VIN must be alpha-numeric")
  .regex(/^[A-HJ-NPR-Z0-9]{17}$/, "Invalid VIN Number");
export type VINSchema = typeof VINSchema;

export const VehicleYearSchema = z.coerce
  .number("Year must be numeric")
  .min(1900, "Vehicle cannot be older than 1900")
  .max(2027, "Vehicle cannot be newer than 2027");
export type VehicleYearSchema = typeof VehicleYearSchema;

export const VehicleSchema = z.object({
  vin: VINSchema,
  modelYear: VehicleYearSchema,
  make: z.string().nonempty(),
  model: z.string().nonempty(),
  trim: z.string().nullish(),
  mileage: z.number().nonnegative().optional(),
});
export type VehicleSchema = typeof VehicleSchema;
type V = z.infer<VehicleSchema>;

export const VehicleSearchFormSchema = z.union([
  z.object({
    vin: VINSchema,
  }),
  z.object({
    year: VehicleYearSchema.transform((val) => String(val)),
    make: z.string().nonempty(),
    model: z.string().nonempty(),
  }),
]);
export type VehicleSearchFormSchema = typeof VehicleSearchFormSchema;
type input = z.infer<VehicleSearchFormSchema>;

export const CarsXESpecsResponseSchema = z.object({
  attributes: z.record(
    z.coerce.string(),
    z.union([z.string(), z.array(z.string())]),
  ),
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
