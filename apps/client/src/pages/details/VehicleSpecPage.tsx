import VehicleSpecTable from "#customs/tables/VehicleSpecTable.tsx";
import { useParams } from "react-router";
import { useGarageContext } from "../../context/garage/garage-context";

export default function VehicleSpecPage() {
  const garage = useGarageContext();
  const { vin } = useParams();

  const specs = garage.specs.filter((vehicle) => vehicle.vin === vin)[0];

  return (
    <>{specs && <VehicleSpecTable specs={specs} className="max-h-full" />}</>
  );
}
