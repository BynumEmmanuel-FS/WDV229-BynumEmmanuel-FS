import {
  GetGarageMaintRoute,
  GetGarageRoute,
  GetGarageSpecsRoute,
} from "@repo/shared/schemas/vehicle/routes";
import { createContext, useContext } from "react";
import * as z from "zod/v4";

export interface GarageContextValues {
  garage: z.infer<typeof GetGarageRoute.output>;
  setGarage: React.Dispatch<z.infer<typeof GetGarageRoute.output>>;
  specs: z.infer<typeof GetGarageSpecsRoute.output>;
  setSpecs: React.Dispatch<z.infer<typeof GetGarageSpecsRoute.output>>;
  maintenance: Array<z.infer<z.infer<typeof GetGarageMaintRoute.output>>>;
  setMaintenance: React.Dispatch<
    Array<z.infer<typeof GetGarageMaintRoute.output>>
  >;
}

export const GarageContext = createContext<GarageContextValues | null>(null);

export function useGarageContext(): GarageContextValues {
  const context = useContext(GarageContext);
  if (context === null) {
    throw new Error("`useGarageContext` must be used within `GarageProvider`");
  }

  return context;
}
