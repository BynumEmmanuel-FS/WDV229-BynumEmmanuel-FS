import { Button } from "#components/ui/button";
import * as Empty from "#components/ui/empty";
import { AppRoutes } from "#utils/app-routes.ts";
import { Outlet, useLocation, useNavigate, useParams } from "react-router";
import { useGarageContext } from "../../context/garage/garage-context";
import DetailSidebar from "./components/DetailSidebar";
import { useEffect } from "react";

export default function DetailsLayout() {
  const { garage } = useGarageContext();
  const { vin } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!vin) {
      if (garage.length !== 0) {
        navigate(location.pathname.replace(":vin", garage[0]));
      } else {
        navigate(AppRoutes.DETAILS_LAYOUT);
      }
    } else if (!garage.includes(vin)) {
      if (garage.length !== 0) {
        if (location.pathname.endsWith("specs")) {
          navigate(AppRoutes.VEHICLE_SPECS.replace(":vin", garage[0]));
        } else if (location.pathname.endsWith("maint")) {
          navigate(AppRoutes.MAINT_SERVICE_HISTORY.replace(":vin", garage[0]));
        }
      } else {
        navigate(AppRoutes.DETAILS_LAYOUT);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, vin]);

  if (!vin) navigate(AppRoutes.DETAILS_LAYOUT);

  return (
    <div className="flex size-full relative">
      <DetailSidebar />
      {garage.length === 0 ? (
        <Empty.Empty>
          <Empty.EmptyHeader>
            <Empty.EmptyTitle>No Garage Vehicles</Empty.EmptyTitle>
            <Empty.EmptyDescription>
              No vehicles have been saved to garage. Go to{" "}
              <strong>Settings</strong> to add vehicle.
            </Empty.EmptyDescription>
          </Empty.EmptyHeader>
          <Empty.EmptyContent>
            <Button onClick={() => navigate(AppRoutes.SETTINGS)}>
              Add Vehicle
            </Button>
          </Empty.EmptyContent>
        </Empty.Empty>
      ) : !vin ? (
        <Empty.Empty>
          <Empty.EmptyHeader>
            <Empty.EmptyTitle>No Selected Vehicle</Empty.EmptyTitle>
            <Empty.EmptyDescription>
              No vehicle has been selected. Select one from sidebar.
            </Empty.EmptyDescription>
          </Empty.EmptyHeader>
        </Empty.Empty>
      ) : !garage.includes(vin) ? (
        <Empty.Empty>
          <Empty.EmptyHeader>
            <Empty.EmptyTitle>Vehicle Not Garaged</Empty.EmptyTitle>
            <Empty.EmptyDescription>
              No vehicle in garage matches this VIN. Add vehicle to garage to
              view details.
            </Empty.EmptyDescription>
          </Empty.EmptyHeader>
          <Empty.EmptyContent>
            <Button onClick={() => navigate(AppRoutes.SETTINGS)}>
              Add Vehicle
            </Button>
          </Empty.EmptyContent>
        </Empty.Empty>
      ) : (
        <Outlet />
      )}
    </div>
  );
}
