import { AppRoutes } from "#utils/app-routes.ts";
import server from "#utils/axios.ts";
import { AxiosError } from "axios";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { useAppContext } from "../../context/app/app-context";
import { GetAuthRoute } from "@repo/shared/schemas/auth/routes";

type ProtectedRouteProperties = {
  render: React.ReactNode;
};

export default function ProtectedRoute({ render }: ProtectedRouteProperties) {
  const { user, setUser } = useAppContext();
  const navigate = useNavigate();

  useEffect(() => {
    const controller = new AbortController();

    const authenticate = async () => {
      try {
        const response = await server.get(import.meta.env.VITE_AUTH_API_ROUTE, {
          signal: controller.signal,
        });
        setUser(await GetAuthRoute.output.parseAsync(response.data));
      } catch (error: unknown) {
        if (error instanceof AxiosError) {
          if (error.status === 401 && !!user) {
            toast.error("Session Expired");
            setUser(undefined);
            navigate(AppRoutes.LOGIN);
          }
        }
      }
    };

    if (!user) authenticate();

    return () => {
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <>{render}</>;
}
