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

export default function GarageTable() {
  const { specs } = useGarageContext();
  const navigate = useNavigate();

  return (
    <DashboardTable
      title="Garage Vehicles"
      className={cn("w-full h-60", specs.length === 0 && "h-75")}
    >
      <Card.Card
        className={cn(
          "flex w-full h-full shadow-lg overflow-hidden",
          specs.length !== 0 && "overflow-auto",
        )}
      >
        <Table.Table className={cn("w-full", specs.length === 0 && "h-full")}>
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
            {specs.length === 0 ? (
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
                      <Empty.EmptyTitle>No Garage Vehicles</Empty.EmptyTitle>
                      <Empty.EmptyDescription>
                        There are currently no vehicles in your garage. Go to{" "}
                        <strong>Settings</strong> to add vehicle.
                      </Empty.EmptyDescription>
                    </Empty.EmptyHeader>
                    <Empty.EmptyContent>
                      <Button onClick={() => navigate(AppRoutes.SETTINGS)}>
                        Add Vehicle
                      </Button>
                    </Empty.EmptyContent>
                  </div>
                </Table.TableCell>
              </Table.TableRow>
            ) : (
              specs.map((spec) => (
                <Table.TableRow key={spec.vin}>
                  <Table.TableCell>{spec.vin}</Table.TableCell>
                  <Table.TableCell>{spec.attributes.year}</Table.TableCell>
                  <Table.TableCell>{spec.attributes.make}</Table.TableCell>
                  <Table.TableCell>{spec.attributes.model}</Table.TableCell>
                  <Table.TableCell>{spec.attributes.trim}</Table.TableCell>
                </Table.TableRow>
              ))
            )}
          </Table.TableBody>
        </Table.Table>
      </Card.Card>
    </DashboardTable>
  );
}
