import { AppRoutes } from "#utils/app-routes.ts";
import server from "#utils/axios.ts";
import { VehicleRecordSchema } from "@repo/shared/schemas/vehicles/data";
import { VehicleMaintenanceFormSchema } from "@repo/shared/schemas/vehicles/forms";
import { AxiosError } from "axios";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import * as z from "zod/v4";
import { AppContext, type AppContextValues } from "./app-context";
import { GetAuthRoute } from "@repo/shared/schemas/auth/routes";

export type AppProviderProperties = {
  children?: React.ReactNode;
};

export default function AppProvider({ children }: AppProviderProperties) {
  const location = useLocation();
  const navigate = useNavigate();

  const [user, setUser] = useState<AppContextValues["user"]>();
  const [vehicles, setVehicles] = useState<AppContextValues["vehicles"]>([]);
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null);
  const [maintHistory, setMaintHistory] = useState<
    Array<z.infer<VehicleMaintenanceFormSchema>>
  >([]);

  useEffect(() => {
    const controller = new AbortController();

    const authenticate = async () => {
      console.log("Authenticating...");
      try {
        const resp = await server.get(
          import.meta.env.VITE_AUTHENTICATION_ROUTE,
          { signal: controller.signal },
        );
        const parsed = await GetAuthRoute.output.parseAsync(resp.data);
        setUser(parsed);
      } catch {
        // pass
      }
    };

    authenticate();
  }, []);

  useEffect(() => {
    const getGarage = async () => {
      if (!user?.email) {
        setVehicles([]);
        return;
      }

      try {
        const resp = await server.get(import.meta.env.VITE_VEHICLE_API_ROUTE);
        const parsed = await z.array(VehicleRecordSchema).parseAsync(resp.data);
        setVehicles(parsed);
      } catch {
        // pass
      }
    };

    getGarage();
  }, [user?.email]);

  useEffect(() => {
    const setSelection = () => {
      if (!selectedVehicle && vehicles[0]) {
        setSelectedVehicle(vehicles[0].vin ?? null);
      } else if (vehicles.length === 0) {
        setSelectedVehicle(null);
      }
    };

    setSelection();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vehicles]);

  useEffect(() => {
    const setHistory = () => {
      if (!selectedVehicle) {
        setMaintHistory([]);
      }
    };

    setHistory();
  }, []);

  const logout = async () => {
    try {
      await server.delete(import.meta.env.VITE_AUTHENTICATION_API_ROUTE);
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
        maintHistory,
        setMaintHistory,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}
