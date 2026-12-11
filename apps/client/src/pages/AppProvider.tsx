import { useEffect, useState } from "react";
import { AppContext, type AppContextValues } from "./app-context";
import * as z from "zod/v4";
import { VehicleSchema } from "@repo/shared/schemas/vehicles";
import server from "#utils/axios.ts";
import { AxiosError } from "axios";
import { ProfileSchema } from "@repo/shared/schemas/authentication";
import { useLocation, useNavigate } from "react-router";
import { AppRoutes } from "#utils/app-routes.ts";

export type AppProviderProperties = {
  children?: React.ReactNode;
};

export default function AppProvider({ children }: AppProviderProperties) {
  const location = useLocation();
  const navigate = useNavigate();

  const [user, setUser] = useState<AppContextValues["user"]>();
  const [vehicles, setVehicles] = useState<Array<z.infer<VehicleSchema>>>([]);

  useEffect(() => {
    const authenicate = async () => {
      try {
        const resp = await server.get(
          import.meta.env.VITE_AUTHENTICATION_API_ROUTE,
        );
        const parsed = await ProfileSchema.safeParseAsync(resp.data);
        if (parsed.success) setUser(parsed.data);
      } catch (error: unknown) {
        if (location.pathname !== AppRoutes.HOME) {
          navigate(AppRoutes.HOME);
        }
      }
    };

    authenicate();
  }, []);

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

  const addVehicle = async (data: z.input<VehicleSchema>) => {
    const parsed = await VehicleSchema.safeParseAsync(data);
    if (!parsed.success) return;

    console.log(parsed.data);
  };

  return (
    <AppContext.Provider
      value={{ user, setUser, logout, vehicles, setVehicles }}
    >
      {children}
    </AppContext.Provider>
  );
}
