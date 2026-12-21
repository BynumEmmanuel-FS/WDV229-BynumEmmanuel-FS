import { Button } from "#components/ui/button";
import * as Card from "#components/ui/card";
import * as Field from "#components/ui/field";
import Form from "#customs/form/form.tsx";
import { AppRoutes } from "#utils/app-routes.ts";
import server from "#utils/axios.ts";
import { useFormHook } from "#utils/useFormHook.ts";
import { AuthRoute } from "@repo/shared/schemas/auth/routes";
import { AxiosError } from "axios";
import { useNavigate } from "react-router";
import { toast } from "sonner";
import { useAppContext } from "../../context/app/app-context";

export default function AuthPage() {
  const { setUser } = useAppContext();
  const navigate = useNavigate();

  const form = useFormHook({
    schema: AuthRoute.input!,
    defaultValues: {
      username: "",
      password: "",
    },
    onSubmit: async (data, form, e) => {
      e?.preventDefault();

      try {
        console.log(data);
        const response = await server.put(
          import.meta.env.VITE_AUTH_ROUTE,
          data,
        );
        const { message, user } = await AuthRoute.output.parseAsync(
          response.data,
        );
        setUser(user);
        toast.success(message);
        form.reset();
        navigate(AppRoutes.DASHBOARD);
      } catch (error: unknown) {
        if (error instanceof AxiosError) {
          if (error.response?.data) toast.error(error.response.data);
        } else {
          console.dir(error);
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
          <Form.Input
            name="username"
            id="auth-username"
            label="Username"
            autoComplete="username"
            required
          />
          <Form.Input
            name="password"
            id="auth-password"
            label="Password"
            type="password"
            autoComplete="current-password"
            required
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
        </Field.FieldGroup>
      </Card.CardContent>
      <Card.CardFooter className={"grid grid-cols-[1fr_2fr] gap-4 w-full"}>
        <Button
          type="button"
          variant={"secondary"}
          onClick={() => navigate(AppRoutes.REGISTER)}
        >
          Register
        </Button>
        <Button type={"submit"}>Sign In</Button>
      </Card.CardFooter>
    </Form>
  );
}
