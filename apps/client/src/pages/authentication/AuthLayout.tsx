import HeroImage from "#assets/app-background.jpeg";
import * as Card from "#components/ui/card";
import { AppRoutes } from "#utils/app-routes.ts";
import { cn } from "cn";
import { Outlet, useLocation } from "react-router";

export default function AuthLayout() {
  const location = useLocation();

  const login = location.pathname === AppRoutes.LOGIN;

  return (
    <div
      className={
        "flex justify-center items-center w-full h-full lg:grid lg:grid-cols-3 xl:grid-cols-2"
      }
    >
      <img
        src={HeroImage}
        alt="Three vintage cars"
        className={"hidden lg:block h-full w-full object-cover overflow-hidden"}
      />
      <div
        className={
          "flex justify-center items-center w-full h-full p-4 lg:col-span-2 xl:col-span-1"
        }
      >
        <Card.Card className={cn("w-full", login ? "max-w-125" : "max-w-175")}>
          <Card.CardHeader>
            <Card.CardTitle>
              {login ? "Authentication" : "Registration"}
            </Card.CardTitle>
            <Card.CardDescription>
              {login
                ? "Sign in to view your garage"
                : "Register to create a garage"}
            </Card.CardDescription>
          </Card.CardHeader>
          <Outlet />
        </Card.Card>
      </div>
    </div>
  );
}
