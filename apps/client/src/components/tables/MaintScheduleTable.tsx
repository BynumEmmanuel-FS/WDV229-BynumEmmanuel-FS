import * as Card from "#components/ui/card";
import * as Table from "#components/ui/table";
import type { VehicleMaintenanceFormSchema } from "@repo/shared/schemas/vehicles/forms";
import * as z from "zod/v4";

export default function MaintScheduleTable({
  schedule,
}: {
  schedule: Array<z.infer<VehicleMaintenanceFormSchema>>;
}) {
  const MaintenanceRow = (maintenance: (typeof schedule)[number]) => (
    <Table.TableRow>
      <Table.TableCell>
        {new Date(maintenance.date).toLocaleDateString()}
      </Table.TableCell>
      <Table.TableCell>{maintenance.vin}</Table.TableCell>
      <Table.TableCell>{maintenance.title}</Table.TableCell>
      <Table.TableCell>{maintenance.desc}</Table.TableCell>
    </Table.TableRow>
  );

  return (
    <Card.Card className="w-full h-full shadow-lg overflow-auto">
      <Table.Table>
        <Table.TableHeader className="bg-slate-200 **:font-black">
          <Table.TableRow>
            <Table.TableHead className="w-2/16">Date</Table.TableHead>
            <Table.TableHead className="w-4/16">VIN</Table.TableHead>
            <Table.TableHead className="w-4/16">Maintenance</Table.TableHead>
            <Table.TableHead className="w-5/16">Description</Table.TableHead>
          </Table.TableRow>
        </Table.TableHeader>
        <Table.TableBody>
          {schedule.map((vehicle) => (
            <MaintenanceRow {...vehicle} />
          ))}
          {schedule.length === 0 && (
            <Table.TableRow>
              <Table.TableCell>""</Table.TableCell>
              <Table.TableCell>""</Table.TableCell>
              <Table.TableCell>""</Table.TableCell>
              <Table.TableCell>""</Table.TableCell>
            </Table.TableRow>
          )}
        </Table.TableBody>
      </Table.Table>
    </Card.Card>
  );
}
