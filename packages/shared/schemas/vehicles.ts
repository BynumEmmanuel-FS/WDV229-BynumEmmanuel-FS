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
    // year: z.literal(""),
    // make: z.literal(""),
    // model: z.literal(""),
  }),
  z
    .object({
      // vin: z.literal(""),
      year: VehicleYearSchema.optional().or(
        z.literal("").transform(() => undefined),
      ),
      make: z
        .string()
        .nonempty()
        .optional()
        .or(z.literal("").transform(() => undefined)),
      model: z
        .string()
        .nonempty()
        .optional()
        .or(z.literal("").transform(() => undefined)),
    })
    .refine(({ year, make, model }) => !year && !make && !model, {
      error: "Must provide year, make, and/or model",
      path: ["year", "make", "model"],
    }),
]);
export type VehicleSearchFormSchema = typeof VehicleSearchFormSchema;
type input = z.infer<VehicleSearchFormSchema>;
