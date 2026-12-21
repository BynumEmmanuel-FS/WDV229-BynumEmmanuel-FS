import { Button } from "#components/ui/button";
import * as Card from "#components/ui/card";
import * as Table from "#components/ui/table";
import Form from "#customs/form/form.tsx";
import VehicleSpecTable from "#customs/tables/VehicleSpecTable.tsx";
import server from "#utils/axios.ts";
import { useFormHook } from "#utils/useFormHook.ts";
import { SearchVehicleRoute } from "@repo/shared/schemas/vehicle/routes";
import { AxiosError } from "axios";
import { cn } from "cn";
import { useState } from "react";
import { toast } from "sonner";
import type z from "zod/v4";

export default function SearchPage() {
  const [specs, setSpecs] = useState<z.infer<typeof SearchVehicleRoute.output>>(
    [],
  );

  return (
    <div className={"flex flex-col items-center w-full h-full p-4 gap-4"}>
      <VehicleSearchComponent setSpecs={setSpecs} />
      {specs.length !== 0 && (
        <Card.Card className="w-full h-full overflow-x-hidden overflow-y-auto">
          {specs.length === 1 ? (
            <VehicleSpecTable specs={specs[0]} />
          ) : (
            <VehicleTable specs={specs} />
          )}
        </Card.Card>
      )}
    </div>
  );
}

interface SearchComponentProperties {
  setSpecs: React.Dispatch<
    React.SetStateAction<z.infer<typeof SearchVehicleRoute.output>>
  >;
}

function VehicleSearchComponent({ setSpecs }: SearchComponentProperties) {
  const { form, ...rest } = useFormHook({
    schema: SearchVehicleRoute.input,
    defaultValues: {
      vin: "",
      year: "",
      make: "",
      model: "",
    },
    mode: "onSubmit",
    onSubmit: async (body) => {
      try {
        const response = await server.post(
          import.meta.env.VITE_VEHICLE_SEARCH_ROUTE,
          body,
        );

        setSpecs(await SearchVehicleRoute.output.parseAsync(response.data));
      } catch (error: unknown) {
        if (error instanceof AxiosError) {
          if (error.response?.data) toast.error(error.response.data);
        }
      }
    },
    onError: (error, form) => {
      console.dir(form.getValues());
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
  specs: z.infer<typeof SearchVehicleRoute.output>;
};

const VehicleTable = ({ specs }: VehicleTableProperties) => {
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
        {specs.map((spec) => (
          <Table.TableRow>
            <Table.TableCell>{spec.attributes.year}</Table.TableCell>
            <Table.TableCell>{spec.attributes.make}</Table.TableCell>
            <Table.TableCell>{spec.attributes.model}</Table.TableCell>
            <Table.TableCell>{spec.attributes.trim}</Table.TableCell>
          </Table.TableRow>
        ))}
      </Table.TableBody>
    </Table.Table>
  );
};
