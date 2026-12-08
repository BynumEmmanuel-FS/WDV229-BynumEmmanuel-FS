import { Button } from "#components/ui/button";
import { CardContent, CardFooter } from "#components/ui/card";
import { FieldGroup, FieldSeparator, FieldSet } from "#components/ui/field";
import Form from "#customs/form/form.tsx";
import { useFormHook } from "#customs/form/useFormHook.ts";
import { AppRoutes } from "#utils/app-routes.ts";
import server from "#utils/axios.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthRegistrationFormSchema } from "@repo/shared/schemas/authentication";
import { useNavigate } from "react-router";

export default function AuthRegistrationPage() {
  const navigate = useNavigate();

  const form = useFormHook({
    resolver: zodResolver(AuthRegistrationFormSchema),
    defaultValues: {
      firstname: "",
      lastname: "",
      email: "",
      username: "",
      password: "",
      confirmPassword: "",
    },
    onSubmit: async (data) => {
      try {
        const resp = await server.post(
          import.meta.env.VITE_AUTH_REGISTRATION_API_ROUTE,
          data,
        );
        console.log(resp);
      } catch (error: unknown) {
        console.error(error);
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
      <CardContent className={"w-full"}>
        <FieldGroup className={"w-full gap-2"}>
          <FieldSet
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
          </FieldSet>
          <FieldSeparator />
          <FieldSet className={"grid grid-cols-3 gap-2"}>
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
          </FieldSet>
        </FieldGroup>
      </CardContent>
      <CardFooter className={"grid grid-cols-[1fr_2fr] gap-4 w-full"}>
        <Button variant={"secondary"} onClick={() => navigate(AppRoutes.LOGIN)}>
          Sign In
        </Button>
        <Button type={"submit"}>Register</Button>
      </CardFooter>
    </Form>
  );
}
