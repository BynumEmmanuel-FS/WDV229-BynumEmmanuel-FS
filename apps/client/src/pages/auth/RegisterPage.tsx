import Form from "#customs/form/form.tsx";
import * as Card from "#components/ui/card";
import * as Field from "#components/ui/field";
import { AppRoutes } from "#utils/app-routes.ts";
import server from "#utils/axios.ts";
import { useFormHook } from "#utils/useFormHook.ts";
import { RegisterRoute } from "@repo/shared/schemas/auth/routes";
import { AxiosError } from "axios";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { Button } from "#components/ui/button";

export default function RegisterPage() {
  const navigate = useNavigate();

  const form = useFormHook({
    schema: RegisterRoute.input,
    defaultValues: {
      firstname: "",
      lastname: "",
      phone: "",
      email: "",
      username: "",
      password: "",
      confirmPassword: "",
    },
    onSubmit: async (data, form) => {
      try {
        const response = await server.post(
          import.meta.env.VITE_AUTH_ROUTE,
          data,
        );
        const message = await RegisterRoute.output.parseAsync(response.data);
        toast.success(message);
        form.reset();
        navigate(AppRoutes.LOGIN);
      } catch (error: unknown) {
        if (error instanceof AxiosError) {
          if (error.response?.data) toast.error(error.response.data);
        }
      }
    },
  });

  return (
    <Form
      {...form}
      className={
        "flex flex-col justify-center items-center w-full h-full p-4 lg:col-span-2 xl:col-span-1"
      }
    >
      <Card.CardContent className={"w-full"}>
        <Field.FieldGroup className={"w-full gap-2"}>
          <Field.FieldSet
            className={
              "grid grid-cols-4 grid-rows-[repeat(fit-content, 2)] gap-2"
            }
          >
            <Form.Input
              id="register-firstname"
              name="firstname"
              label="First Name"
              autoComplete={"given-name"}
              required
              className={"col-span-2"}
            />
            <Form.Input
              id="register-lastname"
              name="lastname"
              label="Last Name"
              autoComplete={"family-name"}
              required
              className={"col-span-2"}
            />
            <Form.Input
              id="register-phone"
              name="phone"
              label="Phone Number"
              autoComplete={"mobile tel"}
            />
            <Form.Input
              id="register-email"
              name="email"
              label="E-Mail Address"
              autoComplete={"email"}
              required
              className={"col-span-3"}
            />
          </Field.FieldSet>
          <Field.FieldSeparator />
          <Field.FieldSet className={"grid grid-cols-3 gap-2"}>
            <Form.Input
              id="register-username"
              name="username"
              label="Username"
              autoComplete={"username"}
              required
            />
            <Form.Input
              type="password"
              id="register-password"
              name="password"
              label="Password"
              autoComplete={"new-password"}
              required
            />
            <Form.Input
              type="password"
              id="register-confirmPassword"
              name="confirmPassword"
              label="Confirm Password"
              autoComplete={"new-password"}
              required
            />
          </Field.FieldSet>
        </Field.FieldGroup>
      </Card.CardContent>
      <Card.CardFooter className={"grid grid-cols-[1fr_2fr] gap-4 w-full"}>
        <Button variant={"secondary"} onClick={() => navigate(AppRoutes.LOGIN)}>
          Sign In
        </Button>
        <Button type={"submit"}>Register</Button>
      </Card.CardFooter>
    </Form>
  );
}
