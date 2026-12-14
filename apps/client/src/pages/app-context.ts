import type { ProfileSchema } from "@repo/shared/schemas/authentication";
import type { VehicleRecordSchema } from "@repo/shared/schemas/vehicles/data";
import { createContext, useContext } from "react";
import * as z from "zod/v4";

export type AppContextValues = {
  user?: z.infer<ProfileSchema>;
  setUser: React.Dispatch<
    React.SetStateAction<z.infer<ProfileSchema> | undefined>
  >;
  logout: () => Promise<void>;
  vehicles: Array<z.infer<VehicleRecordSchema>>;
  setVehicles: React.Dispatch<
    React.SetStateAction<Array<z.infer<VehicleRecordSchema>>>
  >;
  selectedVehicle: string | null;
  setSelectedVehicle: React.Dispatch<string | null>;
};

export const AppContext = createContext<AppContextValues | null>(null);

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === null) {
    throw new Error("`useAppContext` must be used within `AppProvider`");
  }

  return context;
}
