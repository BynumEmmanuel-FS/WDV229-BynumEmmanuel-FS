import * as Sidebar from "#components/ui/sidebar";
import { AppRoutes } from "#utils/app-routes.ts";
import { cn } from "cn";
import { useLocation, useNavigate, useParams } from "react-router";
import { useGarageContext } from "../../../context/garage/garage-context";

type SidebarRoutes = Array<{
  route: string;
  label: string;
}>;

export default function DetailSidebar() {
  const { specs } = useGarageContext();
  const params = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const routes: SidebarRoutes = [
    {
      route: AppRoutes.VEHICLE_SPECS.replace(":vin", params.vin ?? "null"),
      label: "Vehicle Specifications",
    },
    {
      route: AppRoutes.MAINT_SERVICE_HISTORY.replace(
        ":vin",
        params.vin ?? "null",
      ),
      label: "Maintenance History",
    },
  ];

  return (
    <div className="sticky top-0 flex flex-col w-60 max-w-60 xl:w-75 xl:min-w-75 max-h-full bg-slate-200">
      <Sidebar.SidebarContent>
        <Sidebar.SidebarGroup className="p-0">
          <Sidebar.SidebarGroupLabel className="pl-4">
            Garage Vehicles
          </Sidebar.SidebarGroupLabel>
          <Sidebar.SidebarMenu className="gap-0">
            {specs.map(
              ({ vin, attributes: { year, make, model, trim } }, i) => (
                <Sidebar.SidebarMenuItem
                  key={`${make}-${model}-${i}`}
                  onClick={() => {
                    if (location.pathname.endsWith("specs")) {
                      navigate(AppRoutes.VEHICLE_SPECS.replace(":vin", vin));
                    } else if (location.pathname.endsWith("maint")) {
                      navigate(
                        AppRoutes.MAINT_SERVICE_HISTORY.replace(":vin", vin),
                      );
                    }
                  }}
                  className={cn(
                    params.vin === vin && "bg-slate-300",
                    "text-sm cursor-pointer hover:bg-slate-400 p-2 pl-4",
                  )}
                >
                  {`${year} ${make} ${model} ${trim}`}
                </Sidebar.SidebarMenuItem>
              ),
            )}
          </Sidebar.SidebarMenu>
        </Sidebar.SidebarGroup>
        <Sidebar.SidebarGroup className="p-0">
          <Sidebar.SidebarGroupLabel className="pl-4">
            Details
          </Sidebar.SidebarGroupLabel>
          <Sidebar.SidebarGroupContent>
            <Sidebar.SidebarMenu className="gap-0">
              {routes.map(({ route, label }) => (
                <Sidebar.SidebarMenuItem
                  key={route}
                  onClick={() => navigate(route)}
                  className={cn(
                    location.pathname === route && "bg-slate-300",
                    "text-sm cursor-pointer hover:bg-slate-400 p-2 pl-4",
                  )}
                >
                  {label}
                </Sidebar.SidebarMenuItem>
              ))}
            </Sidebar.SidebarMenu>
          </Sidebar.SidebarGroupContent>
        </Sidebar.SidebarGroup>
      </Sidebar.SidebarContent>
    </div>
  );
}
