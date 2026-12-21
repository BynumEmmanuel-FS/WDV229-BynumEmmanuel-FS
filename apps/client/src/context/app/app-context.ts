import type { GetAuthRoute } from "@repo/shared/schemas/auth/routes";
import { createContext, useContext } from "react";
import * as z from "zod/v4";

export interface AppContextValues {
  user?: z.infer<typeof GetAuthRoute.output>;
  setUser: React.Dispatch<z.infer<typeof GetAuthRoute.output> | undefined>;
  logout: () => Promise<void>;
}

export const AppContext = createContext<AppContextValues | null>(null);

export function useAppContext(): AppContextValues {
  const context = useContext(AppContext);
  if (context === null) {
    throw new Error("`useAppContext` must be used inside `AppProvider`");
  }

  return context;
}
