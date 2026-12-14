import { AppRoutes } from "#utils/app-routes.ts";
import server from "#utils/axios.ts";
import { ProfileSchema } from "@repo/shared/schemas/authentication";
import { VehicleRecordSchema } from "@repo/shared/schemas/vehicles/data";
import type { VINSchema } from "@repo/shared/schemas/vehicles/forms";
import { AxiosError } from "axios";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import * as z from "zod/v4";
import { AppContext, type AppContextValues } from "./app-context";

export type AppProviderProperties = {
  children?: React.ReactNode;
};

export default function AppProvider({ children }: AppProviderProperties) {
  const location = useLocation();
  const navigate = useNavigate();

  const [user, setUser] = useState<AppContextValues["user"]>();
  const [vehicles, setVehicles] = useState<AppContextValues["vehicles"]>([]);
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null);

  useEffect(() => {
    const authenticate = async () => {
      console.log("Authenticating...");
      try {
        const resp = await server.get(
          import.meta.env.VITE_AUTHENTICATION_API_ROUTE,
        );
        const parsed = await ProfileSchema.parseAsync(resp.data);
        setUser(parsed);
      } catch (error: unknown) {
        console.dir(error);
      }
    };

    authenticate();
  }, []);

  useEffect(() => {
    const getGarage = async () => {
      console.log("Getting garage...");
      try {
        const resp = await server.get(import.meta.env.VITE_VEHICLE_API_ROUTE);
        const parsed = await z.array(VehicleRecordSchema).parseAsync(resp.data);
        setVehicles(parsed);
      } catch (error: unknown) {
        console.dir(error);
      }
    };

    getGarage();
  }, [user?.email]);

  useEffect(() => {
    const setSelection = () => {
      if (!selectedVehicle && vehicles[0]) {
        setSelectedVehicle(vehicles[0].vin ?? null);
      }
    };

    setSelection();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vehicles]);

  const logout = async () => {
    try {
      const resp = await server.delete(
        import.meta.env.VITE_AUTHENTICATION_API_ROUTE,
      );
      console.log(resp);
      setUser(undefined);
      if (location.pathname !== AppRoutes.HOME) {
        navigate(AppRoutes.HOME);
      }
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        console.error({ code: error.status, message: error.response?.data });
      }
    }
  };

  const addVehicle = async (data: z.input<VINSchema>) => {
    try {
      await server.post(import.meta.env.VITE_VEHICLE_SETTING_API_ROUTE, data);
      const savedVehicles = server.get(import.meta.env.VITE_VEHICLE_API_ROUTE);
    } catch (error: unknown) {}
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        logout,
        vehicles,
        setVehicles,
        selectedVehicle,
        setSelectedVehicle,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
