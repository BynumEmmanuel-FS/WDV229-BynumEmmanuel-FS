import { Field, FieldError, FieldLabel } from "#components/ui/field";
import { Input } from "#components/ui/input";
import {
  Controller,
  type FieldValues,
  FormProvider,
  type SubmitHandler,
  type SubmitErrorHandler,
  useForm,
  useFormContext,
} from "react-hook-form";

export interface FormProperties<
  TFieldValues extends FieldValues = FieldValues,
  TContext = unknown,
  TTransformedValues = TFieldValues,
> extends Omit<React.HTMLAttributes<HTMLFormElement>, "onSubmit" | "onError"> {
  form: ReturnType<typeof useForm<TFieldValues, TContext, TTransformedValues>>;
  onSubmit: SubmitHandler<TTransformedValues, unknown>;
  onError?: SubmitErrorHandler<TFieldValues>;
}

export interface InputProperties extends React.InputHTMLAttributes<HTMLInputElement> {
  name: string;
  id: string;
  label: string;
}

function FormComponent<
  TFieldValues extends FieldValues = FieldValues,
  TContext = unknown,
  TTransformedValues = TFieldValues,
>({
  form,
  children,
  onSubmit,
  onError,
  ...rest
}: FormProperties<TFieldValues, TContext, TTransformedValues>) {
  return (
    <FormProvider {...form}>
      <form {...rest} onSubmit={form.handleSubmit(onSubmit, onError)}>
        {children}
      </form>
    </FormProvider>
  );
}

function FormInput({ onChange, ...props }: InputProperties) {
  const { name, label, className, ...rest } = props;
  const form = useFormContext();

  return (
    <Controller
      name={name}
      control={form.control}
      render={({ field: { onChange: formOnChange, ...field }, fieldState }) => (
        <Field data-invalid={fieldState.invalid} className={className}>
          <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
          <Input
            {...rest}
            {...field}
            id={field.name}
            aria-invalid={fieldState.invalid}
            onChange={(e) => {
              formOnChange(e);
              if (onChange) onChange(e);
            }}
          />
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
}

const Form = Object.assign(FormComponent, {
  Input: FormInput,
});

export default Form;
