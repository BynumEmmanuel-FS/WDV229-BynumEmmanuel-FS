import * as Accordian from "#components/ui/accordion";
import { Button } from "#components/ui/button";
import Form from "#customs/form/form.tsx";
import { useFormHook } from "#customs/form/useFormHook.ts";
import server from "#utils/axios.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ChangePasswordFormSchema,
  ChangeUsernameFormSchema,
  ProfileSchema,
} from "@repo/shared/schemas/authentication";
import { AddVehicleFormSchema } from "@repo/shared/schemas/vehicles/forms";
import { AxiosError } from "axios";

export default function SettingsPage() {
  return (
    <Accordian.Accordion type={"multiple"} className={"w-full"}>
      <Accordian.AccordionItem value="username" className={"px-4"}>
        <Accordian.AccordionTrigger>Change Username</Accordian.AccordionTrigger>
        <Accordian.AccordionContent>
          <ChangeUsernameForm />
        </Accordian.AccordionContent>
      </Accordian.AccordionItem>
      <Accordian.AccordionItem value="password" className={"px-4"}>
        <Accordian.AccordionTrigger>Change Password</Accordian.AccordionTrigger>
        <Accordian.AccordionContent>
          <ChangePasswordForm />
        </Accordian.AccordionContent>
      </Accordian.AccordionItem>
      <Accordian.AccordionItem value="profile" className={"px-4"}>
        <Accordian.AccordionTrigger>Change Profile</Accordian.AccordionTrigger>
        <Accordian.AccordionContent>
          <ChangeProfileForm />
        </Accordian.AccordionContent>
      </Accordian.AccordionItem>
      <AddVehicleForm />
    </Accordian.Accordion>
  );
}

function ChangeUsernameForm() {
  const form = useFormHook({
    resolver: zodResolver(ChangeUsernameFormSchema),
    onSubmit: async (data) => {
      try {
        const resp = await server.put(
          import.meta.env.VITE_USERNAME_SETTING_API_ROUTE,
          data,
        );
        console.log(resp);
      } catch (error: unknown) {
        if (error instanceof AxiosError) {
          console.log({
            status: error.status,
            message: error.message,
            error: error,
          });
        }
      }
    },
  });

  return (
    <Form
      {...form}
      className="flex justify-center items-end px-2 gap-2 w-full max-w-150"
    >
      <Form.Input
        id="username-change"
        name="username"
        label="New Username"
        className="w-2/3"
      />
      <Button type="submit" className="w-1/3">
        Submit
      </Button>
    </Form>
  );
}

function ChangePasswordForm() {
  const form = useFormHook({
    resolver: zodResolver(ChangePasswordFormSchema),
    onSubmit: async (data) => {
      console.log(data);
    },
  });

  return (
    <Form {...form} className="flex justify-center items-end px-2 gap-2 w-full">
      <Form.Input id="old-password" name="oldPassword" label="Old Password" />
      <Form.Input id="new-password" name="newPassword" label="New Password" />
      <Form.Input
        id="username-change"
        name="username"
        label="Confirm New Password"
      />
      <Button type="submit">Submit</Button>
    </Form>
  );
}

function ChangeProfileForm() {
  const form = useFormHook({
    resolver: zodResolver(ProfileSchema),
    onSubmit: async (data) => {
      console.log(data);
    },
  });

  return (
    <Form
      {...form}
      className="grid grid-cols-10 grid-rows-[repeat(2, fit-content)] justify-items-center items-end px-2 gap-2 w-full"
    >
      <Form.Input
        id="firstname-change"
        name="firstname"
        label="First Name"
        className="col-span-4"
      />
      <Form.Input
        id="lastname-change"
        name="lastname"
        label="Last Name"
        className="col-span-4"
      />
      <Button type="submit" className="col-span-2 w-full">
        Submit
      </Button>
      <Form.Input
        id="phone-change"
        name="phone"
        label="Phone Number"
        className="col-span-3"
      />
      <Form.Input
        id="email-change"
        name="email"
        label="E-Mail Address"
        className="col-span-7"
      />
    </Form>
  );
}

function AddVehicleForm() {
  const form = useFormHook({
    resolver: zodResolver(AddVehicleFormSchema),
    defaultValues: {
      vin: "",
    },
    onSubmit: async (data, e) => {
      try {
        const resp = await server.post(
          import.meta.env.VITE_VEHICLE_SETTING_API_ROUTE,
          data,
        );
        console.log(resp.data);
        e?.target.reset();
      } catch (error: unknown) {
        if (error instanceof AxiosError) {
          console.log({
            status: error.status,
            message: error.message,
            error: error.toJSON(),
          });
        }
      }
    },
  });

  return (
    <SettingItem label="Add Vehicle" value="add-vehicle">
      <Form
        {...form}
        className="flex justify-center items-end px-2 gap-2 w-full max-w-150"
      >
        <Form.Input id="vehicle-add" name="vin" label="VIN" className="w-2/3" />
        <Button type="submit" className="w-1/3">
          Submit
        </Button>
      </Form>
    </SettingItem>
  );
}

type SettingItemProperties = {
  label: string;
  value: string;
  children: React.ReactNode;
};

function SettingItem({ label, value, children }: SettingItemProperties) {
  return (
    <Accordian.AccordionItem value={value} className="px-4">
      <Accordian.AccordionTrigger>{label}</Accordian.AccordionTrigger>
      <Accordian.AccordionContent>{children}</Accordian.AccordionContent>
    </Accordian.AccordionItem>
  );
}
