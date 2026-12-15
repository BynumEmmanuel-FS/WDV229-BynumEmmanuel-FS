import * as Card from "#components/ui/card";
import * as Table from "#components/ui/table";
import MaintHistoryTable from "#customs/tables/MaintHistoryTable.tsx";
import server from "#utils/axios.ts";
import { VehicleRecordSchema } from "@repo/shared/schemas/vehicles/data";
import { VehicleMaintenanceFormSchema } from "@repo/shared/schemas/vehicles/forms";
import { useEffect, useState } from "react";
import * as z from "zod/v4";
import { useAppContext } from "../app-context";

export default function DashboardPage() {
  const [history, setHistory] = useState<
    Array<z.infer<VehicleMaintenanceFormSchema>>
  >([]);

  useEffect(() => {
    const getHistory = async () => {
      try {
        const resp = await server.get(
          import.meta.env.VITE_MAINT_HISTORY_API_ROUTE,
        );
        console.log(resp.data);
        setHistory(resp.data ?? []);
      } catch (error: unknown) {
        console.error(error);
      }
    };

    getHistory();
  }, []);

  return (
    <section id="dashboard" className="flex flex-col size-full p-4 gap-4">
      <GarageVehiclesTable />
      <div className="flex flex-col w-full h-full">
        <h2 className="font-semibold text-lg">Maintenance History</h2>
        <MaintHistoryTable history={history} />
      </div>
    </section>
  );
}

function GarageVehiclesTable() {
  const { vehicles } = useAppContext();

  const VehicleRow = (vehicle: z.infer<VehicleRecordSchema>) => (
    <Table.TableRow className="border">
      <Table.TableCell>{vehicle.vin}</Table.TableCell>
      <Table.TableCell>{vehicle.attributes.year}</Table.TableCell>
      <Table.TableCell>{vehicle.attributes.make}</Table.TableCell>
      <Table.TableCell>{vehicle.attributes.model}</Table.TableCell>
      <Table.TableCell>{vehicle.attributes.trim}</Table.TableCell>
    </Table.TableRow>
  );

  return (
    <div className="flex flex-col w-full h-60">
      <h2 className="font-semibold text-lg">Garage Vehicles</h2>
      <Card.Card className="w-full h-full shadow-lg overflow-auto">
        <Table.Table>
          <Table.TableHeader className="bg-slate-200 **:font-black">
            <Table.TableRow>
              <Table.TableHead className="w-7/24">VIN</Table.TableHead>
              <Table.TableHead className="w-2/24">Year</Table.TableHead>
              <Table.TableHead className="w-4/24">Make</Table.TableHead>
              <Table.TableHead className="w-4/24">Model</Table.TableHead>
              <Table.TableHead className="w-7/24">Trim</Table.TableHead>
            </Table.TableRow>
          </Table.TableHeader>
          <Table.TableBody>
            {vehicles.map((vehicle) => (
              <VehicleRow {...vehicle} />
            ))}
            {vehicles.length === 0 && (
              <Table.TableRow>
                <Table.TableCell>""</Table.TableCell>
                <Table.TableCell>""</Table.TableCell>
                <Table.TableCell>""</Table.TableCell>
                <Table.TableCell>""</Table.TableCell>
                <Table.TableCell>""</Table.TableCell>
              </Table.TableRow>
            )}
          </Table.TableBody>
        </Table.Table>
      </Card.Card>
    </div>
  );
}
