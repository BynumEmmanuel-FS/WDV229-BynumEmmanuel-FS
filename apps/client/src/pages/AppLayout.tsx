import * as Avatar from "#components/ui/avatar";
import * as Card from "#components/ui/card";
import * as Dropdown from "#components/ui/dropdown-menu";
import { Toaster } from "#components/ui/sonner";
import { AppRoutes } from "#utils/app-routes.ts";
import { Menu, MenuSquare } from "lucide-react";
import { useState } from "react";
import { Outlet, useNavigate } from "react-router";
import GarageProvider from "../context/garage/GarageProvider";
import { useAppContext } from "../context/app/app-context";
import AppProvider from "../context/app/AppProvider";

export default function AppLayout() {
  return (
    <AppProvider>
      <GarageProvider>
        <div
          className={
            "relative w-dvw h-dvh grid grid-rows-[4rem_auto] gap-4 p-4 bg-black-400 bg-[url(#assets/app-background.jpeg)] bg-blend-multiply"
          }
        >
          <AppBar />
          <Card.Card
            className={
              "flex w-full h-full overflow-x-hidden overflow-y-auto shadow-lg"
            }
          >
            <Outlet />
          </Card.Card>
        </div>
        <Toaster richColors position="top-right" closeButton />
      </GarageProvider>
    </AppProvider>
  );
}

function AppBar() {
  const navigate = useNavigate();
  const appContext = useAppContext();

  const avatarFallback = appContext.user
    ? appContext.user.firstname[0] + appContext.user.lastname[0]
    : "PP";

  return (
    <Card.Card
      className={
        "flex w-full h-full justify-between items-center px-4 py-2 shadow-lg"
      }
    >
      <h1
        className={"font-bold text-2xl cursor-pointer"}
        onClick={() => navigate(AppRoutes.HOME)}
      >
        MyGarage
      </h1>
      <div className={"flex justify-center items-center gap-2"}>
        <NavMenu />
        <Avatar.Avatar>
          <Avatar.AvatarImage />
          <Avatar.AvatarFallback>{avatarFallback}</Avatar.AvatarFallback>
        </Avatar.Avatar>
      </div>
    </Card.Card>
  );
}

function NavMenu() {
  const { user, logout } = useAppContext();
  const navigate = useNavigate();

  const [opened, setOpened] = useState<boolean>(false);

  return (
    <Dropdown.DropdownMenu open={opened} onOpenChange={setOpened}>
      <Dropdown.DropdownMenuTrigger>
        {opened ? <MenuSquare /> : <Menu />}
      </Dropdown.DropdownMenuTrigger>
      <Dropdown.DropdownMenuContent className="w-50" align="start">
        <Dropdown.DropdownMenuGroup>
          <Dropdown.DropdownMenuItem
            onClick={() => navigate(AppRoutes.DASHBOARD)}
          >
            Dashboard
          </Dropdown.DropdownMenuItem>
          <Dropdown.DropdownMenuItem onClick={() => navigate(AppRoutes.SEARCH)}>
            Search
          </Dropdown.DropdownMenuItem>
          <Dropdown.DropdownMenuItem
            onClick={() => navigate(AppRoutes.VEHICLE_SPECS)}
          >
            Vehicle Specifications
          </Dropdown.DropdownMenuItem>
          <Dropdown.DropdownMenuItem
            onClick={() => navigate(AppRoutes.MAINT_SERVICE_HISTORY)}
          >
            Maintenance History
          </Dropdown.DropdownMenuItem>
          {/* <Dropdown.DropdownMenuItem
            onClick={() => navigate(AppRoutes.MAINT_SCHEDULE)}
          >
            Maintenance Schedule
          </Dropdown.DropdownMenuItem> */}
        </Dropdown.DropdownMenuGroup>
        <Dropdown.DropdownMenuSeparator />
        <Dropdown.DropdownMenuGroup>
          <Dropdown.DropdownMenuItem
            onClick={() => navigate(AppRoutes.SETTINGS)}
          >
            Settings
          </Dropdown.DropdownMenuItem>
        </Dropdown.DropdownMenuGroup>
        <Dropdown.DropdownMenuSeparator />
        <Dropdown.DropdownMenuGroup>
          <Dropdown.DropdownMenuItem
            onClick={async () => {
              if (!user) {
                navigate(AppRoutes.LOGIN);
              } else {
                await logout();
              }
            }}
          >
            {user ? "Sign Out" : "Sign In"}
          </Dropdown.DropdownMenuItem>
          {!user && (
            <Dropdown.DropdownMenuItem
              onClick={() => navigate(AppRoutes.REGISTER)}
            >
              Register
            </Dropdown.DropdownMenuItem>
          )}
        </Dropdown.DropdownMenuGroup>
      </Dropdown.DropdownMenuContent>
    </Dropdown.DropdownMenu>
  );
}
