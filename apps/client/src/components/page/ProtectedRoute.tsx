import { AppRoutes } from "#utils/app-routes.ts";
import server from "#utils/axios.ts";
import { ProfileSchema } from "@repo/shared/schemas/authentication";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import { useAppContext } from "../../pages/app-context";

type ProtectedRouteProperties = {
  render: React.ReactNode;
};

export default function ProtectedRoute({ render }: ProtectedRouteProperties) {
  const { user, setUser } = useAppContext();
  const navigate = useNavigate();

  const authenticate = async () => {
    try {
      const resp = await server.get(
        import.meta.env.VITE_AUTHENTICATION_API_ROUTE,
      );
      const parsed = await ProfileSchema.safeParseAsync(resp.data);
      if (parsed.success) setUser(parsed.data);
      else {
        setUser(undefined);
        navigate(AppRoutes.LOGIN);
      }
    } catch {
      setUser(undefined);
      navigate(AppRoutes.LOGIN);
    }
  };

  useEffect(() => {
    if (!user) authenticate();
  });

  useEffect(() => {
    if (user) {
      const checkAuth = setInterval(authenticate, 1000 * 60 * 5);

      return () => {
        clearInterval(checkAuth);
      };
    }
  });

  return <>{render}</>;
}
