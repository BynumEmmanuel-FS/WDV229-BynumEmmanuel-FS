import { Button } from "#components/ui/button";
import * as Card from "#components/ui/card";
import Form from "#customs/form/form.tsx";
import server from "#utils/axios.ts";
import MaintenanceTable from "../dashboard/components/MaintenanceTable.tsx";
import { useParams } from "react-router";
import { useFormHook } from "#utils/useFormHook.ts";
import { PostGarageMaintRoute } from "@repo/shared/schemas/vehicle/routes.ts";
import { useGarageContext } from "../../context/garage/garage-context.ts";
import { toast } from "sonner";
import { AxiosError } from "axios";

export default function MaintHistoryPage() {
  const { vin } = useParams();

  return (
    <section
      id="maint-history"
      className="flex flex-col justify-start items-center size-full p-4 gap-4 overflow-x-hidden overflow-y-auto"
    >
      <AddMaintenanceForm />
      <MaintenanceTable className="h-full" vin={vin} />
    </section>
  );
}

function AddMaintenanceForm() {
  const { vin } = useParams();
  const { setMaintenance } = useGarageContext();

  const form = useFormHook({
    schema: PostGarageMaintRoute.input,
    defaultValues: {
      vin,
      title: "",
    },
    onSubmit: async (data, form) => {
      try {
        const response = await server.post(
          import.meta.env.VITE_MAINT_HISTORY_API_ROUTE,
          data,
        );
        const { message, maintenance } =
          await PostGarageMaintRoute.output.parseAsync(response.data);
        toast.success(message);
        setMaintenance(maintenance);
        form.reset();
      } catch (error: unknown) {
        if (error instanceof AxiosError) {
          if (error.response?.data) toast.error(error.response.data);
        }
      }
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
            required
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
            required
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
