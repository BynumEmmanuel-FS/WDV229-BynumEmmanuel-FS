import { Button } from "#components/ui/button";
import * as Card from "#components/ui/card";
import * as Empty from "#components/ui/empty";
import * as Table from "#components/ui/table";
import { AppRoutes } from "#utils/app-routes.ts";
import { cn } from "cn";
import { Inbox } from "lucide-react";
import { useNavigate } from "react-router";
import { useGarageContext } from "../../../context/garage/garage-context";
import DashboardTable from "./DashboardTable";

export interface MaintTableProperties {
  className?: string;
  vin?: string;
}

export default function MaintenanceTable({
  className,
  vin,
}: MaintTableProperties) {
  const garage = useGarageContext();
  const navigate = useNavigate();

  const maintenance = garage.maintenance.filter((maint) =>
    vin ? maint.vin === vin : true,
  );

  return (
    <DashboardTable
      title="Garage Vehicles"
      className={cn(
        "w-full h-full",
        maintenance.length === 0 && "min-h-75",
        className,
      )}
    >
      <Card.Card
        className={cn(
          "flex w-full h-full shadow-lg overflow-hidden",
          maintenance.length !== 0 && "overflow-auto",
        )}
      >
        <Table.Table
          className={cn("w-full", maintenance.length === 0 && "h-full")}
        >
          <Table.TableHeader className="bg-slate-200 **:font-black">
            <Table.TableRow>
              <Table.TableHead className="w-2/16">Date</Table.TableHead>
              <Table.TableHead className="w-4/16">VIN</Table.TableHead>
              <Table.TableHead className="w-4/16">Maintenance</Table.TableHead>
              <Table.TableHead className="w-5/16">Description</Table.TableHead>
            </Table.TableRow>
          </Table.TableHeader>
          <Table.TableBody>
            {maintenance.length === 0 ? (
              <Table.TableRow>
                <Table.TableCell
                  colSpan={5}
                  className="justify-items-center items-center p-0"
                >
                  <div className="flex flex-col justify-center items-center gap-2">
                    <Empty.EmptyHeader>
                      <Empty.EmptyMedia variant={"icon"}>
                        <Inbox />
                      </Empty.EmptyMedia>
                      <Empty.EmptyTitle>
                        No Maintenance History
                      </Empty.EmptyTitle>
                      <Empty.EmptyDescription>
                        There are currently no maintenance recorded for your
                        vehicle(s). Go to{" "}
                        <strong>Details - Maintenance History</strong> to add
                        record.
                      </Empty.EmptyDescription>
                    </Empty.EmptyHeader>
                    <Empty.EmptyContent>
                      <Button
                        onClick={() =>
                          navigate(AppRoutes.MAINT_SERVICE_HISTORY)
                        }
                      >
                        Add Maintenance Record
                      </Button>
                    </Empty.EmptyContent>
                  </div>
                </Table.TableCell>
              </Table.TableRow>
            ) : (
              maintenance.map((record, i) => (
                <Table.TableRow key={`${record.vin}-${i}`}>
                  <Table.TableCell>
                    {new Date(record.date).toLocaleDateString()}
                  </Table.TableCell>
                  <Table.TableCell>{record.vin}</Table.TableCell>
                  <Table.TableCell>{record.title}</Table.TableCell>
                  <Table.TableCell>{record.desc}</Table.TableCell>
                </Table.TableRow>
              ))
            )}
          </Table.TableBody>
        </Table.Table>
      </Card.Card>
    </DashboardTable>
  );
}
