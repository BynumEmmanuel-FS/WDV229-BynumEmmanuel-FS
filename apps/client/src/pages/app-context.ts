import { createContext, useContext } from "react";

export type AppContextValues = {
  user?: {
    firstname: string;
    lastname: string;
    avatar?: ArrayBuffer;
  };
  setUser: React.Dispatch<
    React.SetStateAction<
      | {
          firstname: string;
          lastname: string;
          avatar?: ArrayBuffer;
        }
      | undefined
    >
  >;
};

export const AppContext = createContext<AppContextValues | null>(null);

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === null) {
    throw new Error("`useAppContext` must be used within `AppProvider`");
  }

  return context;
}
