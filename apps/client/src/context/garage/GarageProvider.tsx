import server from "#utils/axios.ts";
import { parseErrors } from "@repo/shared/schemas/utils/error-parser";
import {
  GetGarageMaintRoute,
  GetGarageRoute,
  GetGarageSpecsRoute,
} from "@repo/shared/schemas/vehicle/routes";
import { AxiosError } from "axios";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import * as z from "zod/v4";
import { useAppContext } from "../app/app-context";
import { GarageContext, type GarageContextValues } from "./garage-context";

export interface GarageProviderProperties {
  children: React.ReactNode;
}

export default function GarageProvider({ children }: GarageProviderProperties) {
  const { user } = useAppContext();

  const [garage, setGarage] = useState<GarageContextValues["garage"]>([]);
  const [specs, setSpecs] = useState<GarageContextValues["specs"]>([]);
  const [maintenance, setMaintenance] = useState<
    GarageContextValues["maintenance"]
  >([]);

  useEffect(() => {
    const controller = new AbortController();

    const getGarage = async () => {
      if (!user) {
        setGarage([]);
        return;
      }

      try {
        const response = await server.get(
          import.meta.env.VITE_GARAGE_VEHICLE_ROUTE,
          { signal: controller.signal },
        );
        setGarage(await GetGarageRoute.output.parseAsync(response.data));
      } catch (error: unknown) {
        if (error instanceof AxiosError) {
          if (error.response?.data) toast.error(error.response.data);
        }
      }
    };

    getGarage();

    return () => {
      controller.abort();
    };
  }, [user]);

  useEffect(() => {
    const controller = new AbortController();

    async function refreshVehicles() {
      if (garage.length === 0) {
        setSpecs([]);
        return;
      }

      try {
        const response = await server.get(
          import.meta.env.VITE_GARAGE_SPECS_ROUTE,
          { signal: controller.signal },
        );
        setSpecs(await GetGarageSpecsRoute.output.parseAsync(response.data));
      } catch (error: unknown) {
        if (error instanceof z.ZodError) {
          console.dir(parseErrors(error));
        } else if (error instanceof AxiosError && !!user) {
          if (error.response?.data) toast.error(error.response.data);
        }
      }
    }

    async function refreshMaintenance() {
      if (garage.length === 0) {
        setMaintenance([]);
        return;
      }

      try {
        const response = await server.get(
          import.meta.env.VITE_GARAGE_MAINT_ROUTE,
          { signal: controller.signal },
        );
        setMaintenance(
          await GetGarageMaintRoute.output.parseAsync(response.data),
        );
      } catch (error: unknown) {
        if (error instanceof z.ZodError) {
          console.dir(parseErrors(error));
        } else if (error instanceof AxiosError && !!user) {
          if (error.response?.data) toast.error(error.response.data);
        }
      }
    }

    refreshVehicles();
    refreshMaintenance();

    return () => {
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [garage]);

  return (
    <GarageContext.Provider
      value={{
        garage,
        setGarage,
        specs,
        setSpecs,
        maintenance,
        setMaintenance,
      }}
    >
      {children}
    </GarageContext.Provider>
  );
}
