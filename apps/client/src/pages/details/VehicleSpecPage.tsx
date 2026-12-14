import VehicleSpecTable from "#customs/tables/VehicleSpecTable.tsx";
import { useAppContext } from "../app-context";

export default function VehicleSpecPage() {
  const { vehicles, selectedVehicle } = useAppContext();

  const vehicle = vehicles.find((val) => val.vin === selectedVehicle);

  return (
    <>
      {vehicle && <VehicleSpecTable vehicle={vehicle} className="max-h-full" />}
    </>
  );
}
