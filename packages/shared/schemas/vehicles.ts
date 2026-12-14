import * as z from "zod/v4";
import { CarsXESpecsResponseSchema } from "./vehicles/carsxe.ts";

export const VINSchema = z
  .string("VIN must be alpha-numeric")
  .regex(/^[A-HJ-NPR-Z0-9]{17}$/, "Invalid VIN Number");
export type VINSchema = typeof VINSchema;
