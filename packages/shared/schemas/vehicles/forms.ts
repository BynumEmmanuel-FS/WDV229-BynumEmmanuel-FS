import * as z from "zod/v4";

export const VINSchema = z
  .string("VIN must be alpha-numeric")
  .regex(/^[A-HJ-NPR-Z0-9]{17}$/, "Invalid VIN Number");
export type VINSchema = typeof VINSchema;

export const AddVehicleFormSchema = z.object({
  vin: VINSchema,
});
export type AddVehicleFormSchema = typeof AddVehicleFormSchema;

export const VehicleYearSchema = z.coerce
  .number("Year must be numeric")
  .min(1900, "Vehicle cannot be older than 1900")
  .max(2027, "Vehicle cannot be newer than 2027");
export type VehicleYearSchema = typeof VehicleYearSchema;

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

export const VehicleMaintenanceFormSchema = z.object({
  vin: VINSchema,
  date: z.coerce
    .date()
    .default(() => new Date())
    .refine((date) => date.getUTCFullYear() >= 1900, {
      error: "Maintenance cannot occur before 1900",
      path: ["data"],
    })
    .refine((date) => Date.now() >= date.valueOf(), {
      error: "Maintenance cannot occur in the future",
      path: ["data"],
    }),
  mileage: z.coerce.number().nonnegative().optional(),
  title: z.string().nonempty(),
  desc: z.string().nonempty().optional(),
});
export type VehicleMaintenanceFormSchema = typeof VehicleMaintenanceFormSchema;
