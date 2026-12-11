import type { ProfileSchema } from "@repo/shared/schemas/authentication";
import type { VehicleSchema } from "@repo/shared/schemas/vehicles";
import { createContext, useContext } from "react";
import * as z from "zod/v4";

export type AppContextValues = {
  user?: z.infer<ProfileSchema>;
  setUser: React.Dispatch<
    React.SetStateAction<z.infer<ProfileSchema> | undefined>
  >;
  logout: () => Promise<void>;
  vehicles: Array<z.infer<VehicleSchema>>;
  setVehicles: React.Dispatch<
    React.SetStateAction<Array<z.infer<VehicleSchema>>>
  >;
};

export const AppContext = createContext<AppContextValues | null>(null);

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === null) {
    throw new Error("`useAppContext` must be used within `AppProvider`");
  }

  return context;
}
