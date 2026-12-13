import { Button } from "#components/ui/button";
import * as Card from "#components/ui/card";
import * as Table from "#components/ui/table";
import Form from "#customs/form/form.tsx";
import { useFormHook } from "#customs/form/useFormHook.ts";
import server from "#utils/axios.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  VehicleSchema,
  VehicleSearchFormSchema,
} from "@repo/shared/schemas/vehicles";
import { cn } from "cn";
import { useState } from "react";
import type z from "zod/v4";

export default function SearchPage() {
  const [foundVehicles, setFoundVehicles] = useState<
    Array<z.infer<VehicleSchema>>
  >([]);

  return (
    <div className={"flex flex-col items-center w-full h-full p-4 gap-4"}>
      <VehicleSearchComponent setFoundVehicles={setFoundVehicles} />
      <VehicleTable vehicles={foundVehicles} />
    </div>
  );
}

type VehicleSearchComponentProperties = {
  setFoundVehicles: React.Dispatch<
    React.SetStateAction<Array<z.infer<VehicleSchema>>>
  >;
};

function VehicleSearchComponent({
  setFoundVehicles,
}: VehicleSearchComponentProperties) {
  const { form, ...rest } = useFormHook({
    resolver: zodResolver(VehicleSearchFormSchema),
    onSubmit: async (body) => {
      try {
        const resp = await server.post(
          import.meta.env.VITE_VEHICLE_SEARCH_API_ROUTE,
          body,
        );
        setFoundVehicles(resp.data);
      } catch (error: unknown) {
        console.error(error);
      }
    },
    onError: (error) => {
      console.error(error);
    },
  });

  const [focused, setFocused] = useState<"vin" | "specs" | null>(null);

  return (
    <Card.Card className={"w-full"}>
      <Card.CardHeader>
        <Card.CardTitle>Vehicle Search</Card.CardTitle>
        <Card.CardDescription>
          Search by VIN or Year, Make, and/or Model
        </Card.CardDescription>
      </Card.CardHeader>
      <Card.CardContent>
        <Form
          form={form}
          {...rest}
          className={
            "grid grid-cols-10 grid-rows-2 justify-items-center items-center gap-2"
          }
        >
          <Form.Input
            id="search-vin"
            name="vin"
            label="VIN"
            disabled={focused === "specs"}
            onChange={() => {
              const values = form.getValues();
              setFocused("vin" in values && values.vin ? "vin" : null);
            }}
            className={"col-span-7"}
          />
          <Button
            type="submit"
            className={cn(
              "w-full col-span-3",
              "vin" in form.formState.errors ? "self-center" : "self-end",
            )}
          >
            Search
          </Button>
          <Form.Input
            type="number"
            min={1900}
            max={new Date().getFullYear() + 1}
            id="search-year"
            name="year"
            label="Year"
            disabled={focused === "vin"}
            onChange={() => {
              const values = form.getValues();
              if (
                ("year" in values && values.year) ||
                ("make" in values && values.make) ||
                ("model" in values && values.model)
              ) {
                if (focused !== "specs") setFocused("specs");
              } else {
                setFocused(null);
              }
            }}
            className={"col-span-2"}
          />
          <Form.Input
            id="search-make"
            name="make"
            label="Make"
            disabled={focused === "vin"}
            onChange={() => {
              const values = form.getValues();
              if (
                ("year" in values && values.year) ||
                ("make" in values && values.make) ||
                ("model" in values && values.model)
              ) {
                if (focused !== "specs") setFocused("specs");
              } else {
                setFocused(null);
              }
            }}
            className={"col-span-3"}
          />
          <Form.Input
            id="search-model"
            name="model"
            label="Model"
            disabled={focused === "vin"}
            onChange={() => {
              const values = form.getValues();
              if (
                ("year" in values && values.year) ||
                ("make" in values && values.make) ||
                ("model" in values && values.model)
              ) {
                if (focused !== "specs") setFocused("specs");
              } else {
                setFocused(null);
              }
            }}
            className={"col-span-5"}
          />
        </Form>
      </Card.CardContent>
    </Card.Card>
  );
}

type VehicleTableProperties = {
  vehicles: Array<z.infer<VehicleSchema>>;
};

const VehicleTable = ({ vehicles }: VehicleTableProperties) => {
  return (
    <Card.Card className="w-full h-full shadow-lg">
      <Table.Table>
        <Table.TableHeader>
          <Table.TableRow>
            <Table.TableHead className="w-3/11">VIN</Table.TableHead>
            <Table.TableHead className="w-1/11">Year</Table.TableHead>
            <Table.TableHead className="w-2/11">Make</Table.TableHead>
            <Table.TableHead className="w-2/11">Model</Table.TableHead>
            <Table.TableHead className="w-3/11">Trim</Table.TableHead>
          </Table.TableRow>
        </Table.TableHeader>
        <Table.TableBody>
          {vehicles.map((vehicle) => (
            <VehicleTableRow vehicle={vehicle} />
          ))}
        </Table.TableBody>
      </Table.Table>
    </Card.Card>
  );
};

type VehicleTableRowProperties = {
  vehicle: z.infer<VehicleSchema>;
};

function VehicleTableRow({ vehicle }: VehicleTableRowProperties) {
  return (
    <Table.TableRow>
      <Table.TableCell>{vehicle.vin}</Table.TableCell>
      <Table.TableCell>{vehicle.modelYear}</Table.TableCell>
      <Table.TableCell>{vehicle.make}</Table.TableCell>
      <Table.TableCell>{vehicle.model}</Table.TableCell>
      <Table.TableCell>{vehicle.trim}</Table.TableCell>
    </Table.TableRow>
  );
}
