import { Button } from "#components/ui/button";
import * as Card from "#components/ui/card";
import * as Table from "#components/ui/table";
import Form from "#customs/form/form.tsx";
import { useFormHook } from "#customs/form/useFormHook.ts";
import server from "#utils/axios.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import { fromSpaghettiText } from "@repo/shared/normalize/spaghetti-text";
import {
  CarsXESpecsResponseSchema,
  CarsXEYearMakeModelResponseSchema,
  VehicleSearchFormSchema,
} from "@repo/shared/schemas/vehicles";
import { cn } from "cn";
import { useState } from "react";
import type z from "zod/v4";

export default function SearchPage() {
  const [vehicles, setVehicles] = useState<
    z.infer<CarsXEYearMakeModelResponseSchema>["trimOptions"] | null
  >(null);
  const [vehicle, setVehicle] =
    useState<z.infer<CarsXESpecsResponseSchema> | null>(null);

  return (
    <div className={"flex flex-col items-center w-full h-full p-4 gap-4"}>
      <VehicleSearchComponent
        setVehicles={setVehicles}
        setVehicle={setVehicle}
      />
      <Card.Card className="w-full h-full overflow-x-hidden overflow-y-auto">
        {vehicle && <VehicleSpecTable vehicle={vehicle} />}
        {vehicles && <VehicleTable vehicles={vehicles} />}
      </Card.Card>
    </div>
  );
}

type VehicleSearchComponentProperties = {
  setVehicles: React.Dispatch<
    React.SetStateAction<
      z.infer<CarsXEYearMakeModelResponseSchema>["trimOptions"] | null
    >
  >;
  setVehicle: React.Dispatch<
    React.SetStateAction<z.infer<CarsXESpecsResponseSchema> | null>
  >;
};

function VehicleSearchComponent({
  setVehicles,
  setVehicle,
}: VehicleSearchComponentProperties) {
  const { form, ...rest } = useFormHook<
    z.input<typeof VehicleSearchFormSchema>,
    unknown,
    z.output<typeof VehicleSearchFormSchema>
  >({
    resolver: zodResolver(VehicleSearchFormSchema),
    mode: "onSubmit",
    onSubmit: async (body) => {
      try {
        const resp = await server.post(
          import.meta.env.VITE_VEHICLE_SEARCH_API_ROUTE,
          body,
        );
        if ("vin" in body) {
          const data = await CarsXESpecsResponseSchema.parseAsync(resp.data);
          setVehicles(null);
          setVehicle(data);
        } else {
          const data = await CarsXEYearMakeModelResponseSchema.parseAsync(
            resp.data,
          );
          setVehicle(null);
          setVehicles(data.trimOptions);
        }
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

type VehicleSpecTableProperties = {
  vehicle: z.infer<CarsXESpecsResponseSchema>;
};

const VehicleSpecTable = ({ vehicle }: VehicleSpecTableProperties) => {
  const SpecCatagoryTitle = ({ label }: { label: string }) => {
    return (
      <Table.TableRow className="bg-slate-100">
        <Table.TableCell colSpan={7} className="font-bold">
          {fromSpaghettiText(label)}
        </Table.TableCell>
      </Table.TableRow>
    );
  };

  const SpecRow = ({
    label,
    value,
  }: {
    label: string;
    value: string | Array<string>;
  }) => {
    return (
      <Table.TableRow>
        <Table.TableCell className="font-semibold">
          {fromSpaghettiText(label)}
        </Table.TableCell>
        <Table.TableCell>
          {Array.isArray(value) ? value.join(", ") : value}
        </Table.TableCell>
      </Table.TableRow>
    );
  };

  return (
    <Table.Table>
      <Table.TableHeader>
        <Table.TableRow className="bg-slate-200 **:font-black">
          <Table.TableHead className="w-2/7 font-bold">
            Specification
          </Table.TableHead>
          <Table.TableHead className="w-5/7 font-bold">Value</Table.TableHead>
        </Table.TableRow>
      </Table.TableHeader>
      <Table.TableBody>
        {Object.entries(vehicle).map(([category, record]) => (
          <>
            <SpecCatagoryTitle key={category} label={category} />
            {Array.isArray(record)
              ? record.map(({ category, name }) => (
                  <SpecRow
                    key={category + name}
                    label={category}
                    value={name}
                  />
                ))
              : Object.entries(record).map(([label, value]) => (
                  <SpecRow key={label + value} label={label} value={value} />
                ))}
          </>
        ))}
      </Table.TableBody>
    </Table.Table>
  );
};

type VehicleTableProperties = {
  vehicles: z.infer<CarsXEYearMakeModelResponseSchema>["trimOptions"];
};

const VehicleTable = ({ vehicles }: VehicleTableProperties) => {
  const VehicleRow = ({ vehicle }: { vehicle: (typeof vehicles)[number] }) => {
    return (
      <Table.TableRow>
        <Table.TableCell>{vehicle.year}</Table.TableCell>
        <Table.TableCell>{vehicle.make}</Table.TableCell>
        <Table.TableCell>{vehicle.model}</Table.TableCell>
        <Table.TableCell>{vehicle.name}</Table.TableCell>
      </Table.TableRow>
    );
  };

  return (
    <Table.Table>
      <Table.TableHeader>
        <Table.TableRow className="bg-slate-200 **:font-black">
          <Table.TableHead className="w-1/10">Year</Table.TableHead>
          <Table.TableHead className="w-2/10">Make</Table.TableHead>
          <Table.TableHead className="w-2/10">Model</Table.TableHead>
          <Table.TableHead className="w-5/10">Trim</Table.TableHead>
        </Table.TableRow>
      </Table.TableHeader>
      <Table.TableBody>
        {vehicles.map((vehicle) => (
          <VehicleRow key={vehicle.trim} vehicle={vehicle} />
        ))}
      </Table.TableBody>
    </Table.Table>
  );
};
