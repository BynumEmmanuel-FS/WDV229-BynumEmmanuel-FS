import { useForm, type FieldErrors, type FieldValues } from "react-hook-form";

export type useFormHookParameters<
  TFieldValues extends FieldValues = FieldValues,
  TContext = unknown,
  TTransformedValues = TFieldValues,
> = Parameters<
  typeof useForm<TFieldValues, TContext, TTransformedValues>
>[0] & {
  onSubmit(
    data: TTransformedValues,
    form: ReturnType<
      typeof useForm<TFieldValues, TContext, TTransformedValues>
    >,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    event?: React.BaseSyntheticEvent<object, any, any> | undefined,
  ): void | Promise<void>;
  onError?: <TFieldValues extends FieldValues>(
    errors: FieldErrors<TFieldValues>,
    form: ReturnType<
      typeof useForm<TFieldValues, TContext, TTransformedValues>
    >,
    event?: React.BaseSyntheticEvent,
  ) => unknown | Promise<unknown>;
};

export function useFormHook<
  TFieldValues extends FieldValues = FieldValues,
  TContext = unknown,
  TTransformedValues = TFieldValues,
>({
  onSubmit,
  onError,
  ...rest
}: useFormHookParameters<TFieldValues, TContext, TTransformedValues>) {
  const form = useForm<TFieldValues, TContext, TTransformedValues>(rest);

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
