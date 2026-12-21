import * as z from "zod/v4";
import { defineRouteSchema } from "../utils/types.ts";
import { SpecsData } from "./carsxe.ts";
import {
  BaseVehicleData,
  GarageMaintData,
  MakeModelSchema,
  VehicleYearSchema,
  VINSchema,
} from "./data.ts";

export const GetGarageRoute = defineRouteSchema({
  output: z.array(VINSchema),
});

export const PostGarageRoute = defineRouteSchema({
  input: z.object({ vin: VINSchema }),
  output: z.object({
    message: z.string().nonempty(),
    garage: GetGarageRoute.output,
  }),
});

export const GetGarageSpecsRoute = defineRouteSchema({
  output: z.array(SpecsData.extend({ vin: VINSchema })),
});

export const GetGarageMaintRoute = defineRouteSchema({
  output: z.array(GarageMaintData),
});

export const PostGarageMaintRoute = defineRouteSchema({
  input: GarageMaintData,
  output: z.object({
    message: z.string().nonempty(),
    maintenance: GetGarageMaintRoute.output,
  }),
});

const isEmpty = (...value: Array<string | number | undefined>) =>
  value.every((val) => ["", undefined, 0].includes(val));
export const SearchVehicleRoute = defineRouteSchema({
  input: z
    .object({
      vin: VINSchema.or(z.literal("")).optional(),
      year: VehicleYearSchema.or(z.literal("")).optional(),
      make: MakeModelSchema.or(z.literal("")).optional(),
      model: MakeModelSchema.or(z.literal("")).optional(),
    })
    .transform(({ vin, year, make, model }) => {
      if (!isEmpty(vin)) {
        return { vin };
      } else {
        return { year, make, model };
      }
    })
    .refine(({ vin, year }) => isEmpty(vin) && !isEmpty(year), {
      error: "Must Provide Vehicle Year",
      path: ["year"],
    })
    .refine(({ vin, make }) => isEmpty(vin) && !isEmpty(make), {
      error: "Must Provide Vehicle Year",
      path: ["make"],
    })
    .refine(({ vin, model }) => isEmpty(vin) && !isEmpty(model), {
      error: "Must Provide Vehicle Model",
      path: ["model"],
    }),
  output: z.array(SpecsData),
});
