import { Button } from "#components/ui/button";
import * as Card from "#components/ui/card";
import Form from "#customs/form/form.tsx";
import { useFormHook } from "#customs/form/useFormHook.ts";
import MaintHistoryTable from "#customs/tables/MaintHistoryTable.tsx";
import server from "#utils/axios.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import { VehicleMaintenanceFormSchema } from "@repo/shared/schemas/vehicles/forms";
import { useEffect } from "react";
import { useAppContext } from "../app-context.ts";

export default function MaintHistoryPage() {
  const { selectedVehicle, maintHistory, setMaintHistory } = useAppContext();

  useEffect(() => {
    const getHistory = async () => {
      if (!selectedVehicle) {
        setMaintHistory([]);
        return;
      }

      try {
        const resp = await server.get(
          `${import.meta.env.VITE_MAINT_HISTORY_API_ROUTE}?vin=${selectedVehicle}`,
        );
        console.log(resp.data);
        setMaintHistory(resp.data ?? []);
      } catch (error: unknown) {
        console.error(error);
      }
    };

    getHistory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedVehicle]);

  return (
    <section
      id="maint-history"
      className="flex flex-col justify-start items-center size-full p-4 gap-4 overflow-x-hidden overflow-y-auto"
    >
      <AddMaintenanceForm />
      <MaintHistoryTable history={maintHistory} />
    </section>
  );
}

function AddMaintenanceForm() {
  const { selectedVehicle, setMaintHistory } = useAppContext();

  const form = useFormHook({
    resolver: zodResolver(VehicleMaintenanceFormSchema) as never,
    defaultValues: {
      vin: selectedVehicle!,
      date: new Date(),
      title: "",
    },
    onSubmit: async (data, form) => {
      try {
        const resp = await server.post(
          import.meta.env.VITE_MAINT_HISTORY_API_ROUTE,
          data,
        );
        setMaintHistory(resp.data ?? []);
        console.log(resp);
        form.reset();
      } catch (error: unknown) {
        console.error(error);
      }
    },
    onError: (error) => {
      console.error(error);
    },
  });

  return (
    <Form {...form} className="w-full h-fit">
      <Card.Card className="w-full h-fit">
        <Card.CardHeader className="relative">
          <Card.CardTitle>Add Maintenance</Card.CardTitle>
          <Card.CardDescription>
            Add service history to your vehicle
          </Card.CardDescription>
          <Button
            type="submit"
            className="absolute top-1/2 -translate-y-1/2 right-6"
          >
            Add
          </Button>
        </Card.CardHeader>
        <Card.CardContent className="grid grid-cols-[auto_10rem] grid-rows-[repeat(3, fit-content)] lg:grid-cols-[12rem_10rem_auto] lg:grid-rows-[repeat(2, fit-content)] gap-2">
          <Form.Input
            id="maint-date"
            name="date"
            label="Date"
            type="datetime-local"
          />
          <Form.Input
            id="maint-mileage"
            name="mileage"
            label="Mileage"
            type="number"
            step={0.1}
          />
          <Form.Input
            id="maint-title"
            name="title"
            label="Title"
            className="col-span-2 lg:col-span-1"
          />
          <Form.TextArea
            id="maint-desc"
            name="desc"
            label="Description"
            resize={false}
            className="h-24 col-span-2 lg:col-span-3"
          />
        </Card.CardContent>
      </Card.Card>
    </Form>
  );
}
