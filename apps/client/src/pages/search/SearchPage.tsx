import { Button } from "#components/ui/button";
import * as Card from "#components/ui/card";
import Form from "#customs/form/form.tsx";
import { useFormHook } from "#customs/form/useFormHook.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import { VehicleSearchFormSchema } from "@repo/shared/schemas/vehicles";
import { cn } from "cn";
import { useState } from "react";

export default function SearchPage() {
  return (
    <div className={"flex flex-col items-center w-full h-full p-4 gap-4"}>
      <VehicleSearchComponent />
    </div>
  );
}

function VehicleSearchComponent() {
  const { form, ...rest } = useFormHook({
    resolver: zodResolver(VehicleSearchFormSchema),
    onSubmit: async (data) => {
      console.log(data);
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
              const { vin } = form.getValues();
              setFocused(vin ? "vin" : null);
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
              const { year, make, model } = form.getValues();
              if (year || make || model) {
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
              const { year, make, model } = form.getValues();
              if (year || make || model) {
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
              const { year, make, model } = form.getValues();
              if (year || make || model) {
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
