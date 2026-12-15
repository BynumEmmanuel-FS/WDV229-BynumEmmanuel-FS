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
    <section
      id="dashboard"
      className="grid grid-cols-1 grid-rows-3 xl:grid-cols-2 xl:grid-rows-[15rem_auto] justify-items-center items-start gap-2 p-4 size-full"
    >
      <GarageVehiclesTable />
      <div className="flex flex-col w-full h-full">
        <h2 className="font-semibold text-lg">Maintenance History</h2>
        <MaintHistoryTable history={history} />
      </div>
      <VehicleSafetyNoticeTable />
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
    <div className="flex flex-col w-full h-full xl:col-span-2">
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

type SafetyNoticeTableData = Array<Record<"vin" | "notice", string>>;

function VehicleSafetyNoticeTable() {
  const [notices] = useState<SafetyNoticeTableData>([]);

  const SafetyNoticeRow = (notice: SafetyNoticeTableData[number]) => (
    <Table.TableRow className="border w-full">
      <Table.TableCell>{notice.vin}</Table.TableCell>
      <Table.TableCell>{notice.notice}</Table.TableCell>
    </Table.TableRow>
  );

  return (
    <div className="flex flex-col w-full h-full">
      <h2 className="font-semibold text-lg">Safety Notices</h2>
      <Table.Table className={"table col-span-2 border"}>
        <Table.TableHeader>
          <Table.TableRow>
            <Table.TableHead className="w-1/4">VIN</Table.TableHead>
            <Table.TableHead className="w-3/4">Notice</Table.TableHead>
          </Table.TableRow>
        </Table.TableHeader>
        <Table.TableBody>
          {notices.map((vehicle) => (
            <SafetyNoticeRow {...vehicle} />
          ))}
          {notices.length === 0 && (
            <Table.TableRow>
              <Table.TableCell>""</Table.TableCell>
              <Table.TableCell>""</Table.TableCell>
            </Table.TableRow>
          )}
        </Table.TableBody>
      </Table.Table>
    </div>
  );
}
