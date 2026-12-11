import { Button } from "#components/ui/button";
import { CardContent, CardFooter } from "#components/ui/card";
import { FieldGroup } from "#components/ui/field";
import Form from "#customs/form/form.tsx";
import { useFormHook } from "#customs/form/useFormHook.ts";
import { AppRoutes } from "#utils/app-routes.ts";
import server from "#utils/axios.ts";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthFormSchema } from "@repo/shared/schemas/authentication";
import { useNavigate } from "react-router";
import { useAppContext } from "../app-context";

export default function AuthPage() {
  const app = useAppContext();
  const navigate = useNavigate();

  const form = useFormHook({
    resolver: zodResolver(AuthFormSchema),
    defaultValues: {
      username: "",
      password: "",
    },
    onSubmit: async (data) => {
      try {
        const resp = await server.post(
          import.meta.env.VITE_AUTHENTICATION_API_ROUTE,
          data,
        );
        app.setUser(resp.data);
        navigate(AppRoutes.DASHBOARD);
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
          <Form.Input
            name="username"
            id="auth-username"
            label="Username"
            autoComplete="username"
          />
          <Form.Input
            name="password"
            id="auth-password"
            label="Password"
            type="password"
            autoComplete="current-password"
          />
          <p>
            Forgot your password?{" "}
            <span>
              <Button
                type="button"
                variant="link"
                className={"m-0 p-0"}
                onClick={() => console.log("Resetting...")}
              >
                Reset Now
              </Button>
            </span>
          </p>
        </FieldGroup>
      </CardContent>
      <CardFooter className={"grid grid-cols-[1fr_2fr] gap-4 w-full"}>
        <Button
          variant={"secondary"}
          onClick={() => navigate(AppRoutes.REGISTER)}
        >
          Register
        </Button>
        <Button type={"submit"}>Sign In</Button>
      </CardFooter>
    </Form>
  );
}
