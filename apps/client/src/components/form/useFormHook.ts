import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type FieldErrors, type FieldValues } from "react-hook-form";
import * as z from "zod/v4";

export type useFormHookParameters<
  TFieldValues extends FieldValues = FieldValues,
  TContext = unknown,
  TTransformedValues = TFieldValues,
  Schema extends z.ZodObject = z.ZodObject,
> = Omit<
  Parameters<typeof useForm<TFieldValues, TContext, TTransformedValues>>[0],
  "resolver"
> & {
  schema: Schema;
  onSubmit(
    data: TTransformedValues,
    form: ReturnType<
      typeof useForm<TFieldValues, TContext, TTransformedValues>
    >,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    event?: React.BaseSyntheticEvent<object, unknown, unknown> | undefined,
  ): void | Promise<void>;
  onError?: <TFieldValues extends FieldValues>(
    errors: FieldErrors<TFieldValues>,
    form: ReturnType<
      typeof useForm<TFieldValues, TContext, TTransformedValues>
    >,
    event?: React.BaseSyntheticEvent,
  ) => unknown | Promise<unknown>;
};

export type useFormHookParams<
  Schema extends z.ZodObject,
  Context = unknown,
  Input extends FieldValues = z.input<Schema>,
  Output extends FieldValues = z.output<Schema>,
> = {
  schema: Schema;
  onSubmit: (
    data: Output,
    form: ReturnType<typeof useForm<Input, Context, Output>>,
    event?: React.BaseSyntheticEvent<object, unknown, unknown> | undefined,
  ) => void | Promise<void>;
  onError?: (
    errors: FieldErrors<Input>,
    form: ReturnType<typeof useForm<Input, Context, Output>>,
    event?: React.BaseSyntheticEvent<object, unknown, unknown>,
  ) => void | Promise<void>;
};

export function useFormHook<
  TFieldValues extends FieldValues = FieldValues,
  TContext = unknown,
  TTransformedValues = TFieldValues,
  Schema extends z.ZodObject = z.ZodObject,
>({
  schema,
  onSubmit,
  onError,
  ...rest
}: useFormHookParameters<TFieldValues, TContext, TTransformedValues, Schema>) {
  const form = useForm<TFieldValues, TContext, TTransformedValues>({
    ...rest,
    resolver: zodResolver(schema),
  });

  function submitter(
    data: TTransformedValues,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    event?: React.BaseSyntheticEvent<object, any, any> | undefined,
  ) {
    return onSubmit(data, form, event);
  }

  function errorHandler(
    errors: FieldErrors<TFieldValues>,
    event?: React.BaseSyntheticEvent,
  ): unknown | Promise<unknown> {
    return onError ? onError(errors, form, event) : undefined;
  }

  return { form, onSubmit: submitter, onError: errorHandler };
}

export type useFormHookReturn<
  TFieldValues extends FieldValues = FieldValues,
  TContext = unknown,
  TTransformedValues = TFieldValues,
> = ReturnType<typeof useFormHook<TFieldValues, TContext, TTransformedValues>>;
