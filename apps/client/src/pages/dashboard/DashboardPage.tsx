import * as Table from "#components/ui/table";
import { useState } from "react";
import * as z from "zod/v4";
import { VehicleRecordSchema } from "@repo/shared/schemas/vehicles/data";
import { useAppContext } from "../app-context";

export default function DashboardPage() {
  return (
    <section
      id="dashboard"
      className="grid grid-cols-1 grid-rows-3 xl:grid-cols-2 xl:grid-rows-[fit-content_auto] justify-items-center items-start gap-2 p-4 size-full"
    >
      <GarageVehiclesTable />
      <VehicleMaintenanceTable />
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
    <div className="flex flex-col w-full h-fit xl:col-span-2">
      <h2 className="font-semibold text-lg">Garage Vehicles</h2>
      <Table.Table className={"col-span-2 border"}>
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
    </div>
  );
}

type MaintenanceTableData = Array<
  Record<"vin" | "desc", string> & { date: Date }
>;

function VehicleMaintenanceTable() {
  const [maint] = useState<MaintenanceTableData>([]);

  const MaintenanceRow = (maintenance: MaintenanceTableData[number]) => (
    <Table.TableRow className="border w-full">
      <Table.TableCell>{maintenance.date.toLocaleDateString()}</Table.TableCell>
      <Table.TableCell>{maintenance.vin}</Table.TableCell>
      <Table.TableCell>{maintenance.desc}</Table.TableCell>
    </Table.TableRow>
  );

  return (
    <div className="flex flex-col w-full h-full">
      <h2 className="font-semibold text-lg">Maintenance History</h2>
      <Table.Table className={"table col-span-2 border"}>
        <Table.TableHeader>
          <Table.TableRow>
            <Table.TableHead className="w-1/8">Date</Table.TableHead>
            <Table.TableHead className="w-2/8">VIN</Table.TableHead>
            <Table.TableHead className="w-5/8">Maintenance</Table.TableHead>
          </Table.TableRow>
        </Table.TableHeader>
        <Table.TableBody>
          {maint.map((vehicle) => (
            <MaintenanceRow {...vehicle} />
          ))}
          {maint.length === 0 && (
            <Table.TableRow>
              <Table.TableCell className="table-cell">""</Table.TableCell>
              <Table.TableCell>""</Table.TableCell>
              <Table.TableCell>""</Table.TableCell>
            </Table.TableRow>
          )}
        </Table.TableBody>
      </Table.Table>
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
