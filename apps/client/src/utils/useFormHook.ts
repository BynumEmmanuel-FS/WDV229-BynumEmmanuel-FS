import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type FieldErrors } from "react-hook-form";
import * as z from "zod/v4";

export type useFormHookParams<
  Schema extends z.ZodObject | z.ZodPipe<z.ZodObject>,
  Context = unknown,
> = Parameters<
  typeof useForm<z.input<Schema>, Context, z.output<Schema>>
>[0] & {
  schema: Schema;
  onSubmit: (
    data: z.output<Schema>,
    form: ReturnType<
      typeof useForm<z.input<Schema>, Context, z.output<Schema>>
    >,
    event?: React.BaseSyntheticEvent<object, unknown, unknown> | undefined,
  ) => void | Promise<void>;
  onError?: (
    errors: FieldErrors<z.input<Schema>>,
    form: ReturnType<
      typeof useForm<z.input<Schema>, Context, z.output<Schema>>
    >,
    event?: React.BaseSyntheticEvent<object, unknown, unknown>,
  ) => void | Promise<void>;
};

export function useFormHook<
  Schema extends z.ZodObject | z.ZodPipe<z.ZodObject>,
  Context = unknown,
>({
  schema,
  onSubmit,
  onError,
  ...params
}: useFormHookParams<Schema, Context>) {
  const form = useForm<z.input<Schema>, Context, z.output<Schema>>({
    ...params,
    resolver: zodResolver(schema),
  });

  const submitHandler = async (
    data: z.output<Schema>,
    event?: React.BaseSyntheticEvent<object, unknown, unknown> | undefined,
  ): Promise<void> => {
    return onSubmit(data, form, event);
  };

  const errorHandler = async (
    errors: FieldErrors<z.input<Schema>>,
    event?: React.BaseSyntheticEvent<object, unknown, unknown>,
  ): Promise<void> => {
    return onError?.(errors, form, event);
  };

  return { form, onSubmit: submitHandler, onError: errorHandler };
}
