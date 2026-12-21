import * as Sidebar from "#components/ui/sidebar";
import { AppRoutes, type AppRoute } from "#utils/app-routes.ts";
import { cn } from "cn";
import { useLocation, useNavigate } from "react-router";
import {
  useGarageContext,
  type GarageContextValues,
} from "../../../context/garage/garage-context";

type SidebarRoutes = Array<{
  route: AppRoute;
  label: string;
}>;

export default function DetailSidebar() {
  const { garage, specs } = useGarageContext();
  const location = useLocation();
  const navigate = useNavigate();

  const VehicleItem = ({
    vin,
    attributes: { year, make, model, trim },
  }: Pick<GarageContextValues["specs"][number], "attributes" | "vin">) => (
    <Sidebar.SidebarMenuItem
    //   onClick={() => setSelectedVehicle(vin)}
    //   className={cn(
    //     selectedVehicle === vin && "bg-slate-300",
    //     "text-sm cursor-pointer hover:bg-slate-400 p-2 pl-4",
    //   )}
    >{`${year} ${make} ${model} ${trim}`}</Sidebar.SidebarMenuItem>
  );

  const PageItem = ({ label, route }: SidebarRoutes[number]) => (
    <Sidebar.SidebarMenuItem
      onClick={() => navigate(route)}
      className={cn(
        location.pathname === route && "bg-slate-300",
        "text-sm cursor-pointer hover:bg-slate-400 p-2 pl-4",
      )}
    >
      {label}
    </Sidebar.SidebarMenuItem>
  );

  const routes: SidebarRoutes = [
    { route: AppRoutes.VEHICLE_SPECS, label: "Vehicle Specifications" },
    { route: AppRoutes.MAINT_SERVICE_HISTORY, label: "Maintenance History" },
    // { route: AppRoutes.MAINT_SCHEDULE, label: "Maintenance Schedule" },
  ];

  return (
    <div className="sticky top-0 flex flex-col w-60 max-w-60 xl:w-75 xl:min-w-75 max-h-full bg-slate-200">
      <Sidebar.SidebarContent>
        <Sidebar.SidebarGroup className="p-0">
          <Sidebar.SidebarGroupLabel className="pl-4">
            Garage Vehicles
          </Sidebar.SidebarGroupLabel>
          <Sidebar.SidebarMenu className="gap-0">
            {specs.map(({ year, make, model, trim }) => (
              <Sidebar.SidebarMenuItem
              //   onClick={() => setSelectedVehicle(vin)}
              //   className={cn(
              //     selectedVehicle === vin && "bg-slate-300",
              //     "text-sm cursor-pointer hover:bg-slate-400 p-2 pl-4",
              //   )}
              >
                {`${year} ${make} ${model} ${trim}`}
              </Sidebar.SidebarMenuItem>
            ))}
          </Sidebar.SidebarMenu>
        </Sidebar.SidebarGroup>
        <Sidebar.SidebarGroup className="p-0">
          <Sidebar.SidebarGroupLabel className="pl-4">
            Details
          </Sidebar.SidebarGroupLabel>
          <Sidebar.SidebarGroupContent>
            <Sidebar.SidebarMenu className="gap-0">
              {routes.map(({ route, label }) => (
                <PageItem key={route} route={route} label={label} />
              ))}
            </Sidebar.SidebarMenu>
          </Sidebar.SidebarGroupContent>
        </Sidebar.SidebarGroup>
      </Sidebar.SidebarContent>
    </div>
  );
}
