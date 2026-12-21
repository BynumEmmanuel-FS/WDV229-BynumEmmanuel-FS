import type { GetAuthRoute } from "@repo/shared/schemas/auth/routes";
import type { VehicleRecordSchema } from "@repo/shared/schemas/vehicles/data";
import type { VehicleMaintenanceFormSchema } from "@repo/shared/schemas/vehicles/forms";
import { createContext, useContext } from "react";
import * as z from "zod/v4";

export type AppContextValues = {
  user?: z.infer<typeof GetAuthRoute.output>;
  setUser: React.Dispatch<
    React.SetStateAction<z.infer<typeof GetAuthRoute.output> | undefined>
  >;
  logout: () => Promise<void>;
  vehicles: Array<z.infer<VehicleRecordSchema>>;
  setVehicles: React.Dispatch<
    React.SetStateAction<Array<z.infer<VehicleRecordSchema>>>
  >;
  selectedVehicle: string | null;
  setSelectedVehicle: React.Dispatch<string | null>;
  maintHistory: Array<z.infer<VehicleMaintenanceFormSchema>>;
  setMaintHistory: React.Dispatch<Array<z.infer<VehicleMaintenanceFormSchema>>>;
};

export const AppContext = createContext<AppContextValues | null>(null);

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === null) {
    throw new Error("`useAppContext` must be used within `AppProvider`");
  }

  return context;
}
