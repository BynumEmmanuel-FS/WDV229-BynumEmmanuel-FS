import { AppRoutes } from "#utils/app-routes.ts";
import server from "#utils/axios.ts";
import { AxiosError } from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { AppContext, type AppContextValues } from "./app-context";

export type AppProviderProps = {
  children?: React.ReactNode;
};

export default function AppProvider({ children }: AppProviderProps) {
  const navigate = useNavigate();
  const [user, setUser] = useState<AppContextValues["user"]>();

  useEffect(() => {
    const controller = new AbortController();

    const refreshAuth = setInterval(
      async () => {
        try {
          await server.get(import.meta.env.VITE_AUTH_ROUTE, {
            signal: controller.signal,
          });
        } catch (error: unknown) {
          if (error instanceof AxiosError) {
            if (error.status === 401 && !!user) {
              toast.error("Session Expired");
              setUser(undefined);
              navigate(AppRoutes.LOGIN);
            }
          }
        }
      },
      1000 * 60 * 5,
    );

    return () => {
      controller.abort();
      clearInterval(refreshAuth);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const logout = async () => {
    try {
      await server.delete(import.meta.env.VITE_AUTH_ROUTE);
      toast.success("Successfully Logged Out");
      navigate(AppRoutes.LOGIN);
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        if (error.response?.data) toast.error(error.response.data);
      } else {
        console.error(error);
      }
    }
  };

  return (
    <AppContext.Provider value={{ user, setUser, logout }}>
      {children}
    </AppContext.Provider>
  );
}
