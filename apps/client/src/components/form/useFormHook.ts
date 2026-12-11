import {
  type FieldValues,
  type SubmitHandler,
  type SubmitErrorHandler,
  useForm,
} from "react-hook-form";

export type useFormHookParameters<
  TFieldValues extends FieldValues = FieldValues,
  TContext = unknown,
  TTransformedValues = TFieldValues,
> = Parameters<
  typeof useForm<TFieldValues, TContext, TTransformedValues>
>[0] & {
  onSubmit: SubmitHandler<TTransformedValues, unknown>;
  onError?: SubmitErrorHandler<TFieldValues>;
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
  return { form, onSubmit, onError };
}
