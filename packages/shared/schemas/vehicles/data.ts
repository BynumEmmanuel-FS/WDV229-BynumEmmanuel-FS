import * as z from "zod/v4";
import { VINSchema } from "../vehicles.ts";
import { CarsXESpecsResponseSchema } from "./carsxe.ts";
import { VehicleYearSchema } from "./forms.ts";

export const VehicleRecordSchema = CarsXESpecsResponseSchema.extend({
  vin: VINSchema,
});
export type VehicleRecordSchema = typeof VehicleRecordSchema;

export const VehicleOwnerSchema = z.object({
  owner: z.email(),
  vin: VINSchema,
});
export type VehicleOwnerSchema = typeof VehicleOwnerSchema;

export const VehicleDashboardRowSchema = z.object({
  vin: VINSchema,
  year: VehicleYearSchema,
  make: z.string().nonempty(),
  model: z.string().nonempty(),
  trim: z.string().nonempty(),
});
export type VehicleDashboardRowSchema = typeof VehicleDashboardRowSchema;
