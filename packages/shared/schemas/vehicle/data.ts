import { titleCase } from "title-case";
import * as z from "zod/v4";
import { UserSchema } from "../auth/data.ts";
import { SpecsData } from "./carsxe.ts";

export const VINSchema = z
  .string("VIN must be alpha-numeric")
  .regex(/^[A-HJ-NPR-Z0-9]{17}$/, "Invalid VIN Number");

export const VehicleYearSchema = z.coerce
  .number("Year must be numeric")
  .min(1900, "Vehicle cannot be older than 1900")
  .max(2027, "Vehicle cannot be newer than 2027");

export const MakeModelSchema = z
  .string()
  .nonempty()
  .transform((val) => titleCase(val));

export const BaseVehicleData = z.object({
  year: VehicleYearSchema,
  make: MakeModelSchema,
  model: MakeModelSchema,
  trim: z.string().nonempty(),
});

export const GarageVehicleData = z.object({
  owner: UserSchema.shape.email,
  vin: VINSchema,
});

export const GarageSpecsData = SpecsData.extend({
  vin: VINSchema,
});

export const GarageMaintData = z.object({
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
