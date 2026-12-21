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

export const SearchVehicleRoute = defineRouteSchema({
  input: z
    .object({
      vin: VINSchema.optional(),
      year: VehicleYearSchema.optional(),
      make: MakeModelSchema.optional(),
      model: MakeModelSchema.optional(),
    })
    .transform(({ vin, year, make, model }) => {
      if (!!vin) {
        return { vin };
      } else {
        return { year, make, model };
      }
    })
    .refine(
      ({ vin, year, make, model }) => {
        return !!vin && !year && !make && !model;
      },
      {
        error: "Must Provide Only VIN",
        path: ["VIN"],
      },
    )
    .refine(({ vin, year }) => !vin && !!year, {
      error: "Must Provide Vehicle Year",
      path: ["year"],
    })
    .refine(({ vin, make }) => !vin && !!make, {
      error: "Must Provide Vehicle Year",
      path: ["make"],
    })
    .refine(({ vin, model }) => !vin && !!model, {
      error: "Must Provide Vehicle Model",
      path: ["model"],
    }),
  output: z.union([SpecsData, z.array(BaseVehicleData)]),
});
