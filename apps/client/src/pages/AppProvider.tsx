import { useState } from "react";
import { AppContext, type AppContextValues } from "./app-context";
import * as z from "zod/v4";
import { VehicleSchema } from "@repo/shared/schemas/vehicles";

export type AppProviderProperties = {
  children?: React.ReactNode;
};

export default function AppProvider({ children }: AppProviderProperties) {
  const [user, setUser] = useState<AppContextValues["user"]>();
  const [vehicles, setVehicles] = useState<Array<z.infer<VehicleSchema>>>([]);

  const addVehicle = async (data: z.input<VehicleSchema>) => {
    const parsed = await VehicleSchema.safeParseAsync(data);
    if (!parsed.success) return;

    console.log(parsed.data);
  };

  return (
    <AppContext.Provider value={{ user, setUser }}>
      {children}
    </AppContext.Provider>
  );
}
