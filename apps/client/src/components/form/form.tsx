import {
  Field,
  FieldError,
  FieldLabel,
  FieldDescription,
} from "#components/ui/field";
import { Input } from "#components/ui/input";
import { Textarea } from "#components/ui/textarea";
import { cn } from "cn";
import {
  Controller,
  type FieldValues,
  FormProvider,
  useFormContext,
} from "react-hook-form";
import type { useFormHookReturn } from "./useFormHook";

export interface FormProperties<
  TFieldValues extends FieldValues = FieldValues,
  TContext = unknown,
  TTransformedValues = TFieldValues,
>
  extends
    Omit<React.HTMLAttributes<HTMLFormElement>, "onSubmit" | "onError">,
    useFormHookReturn<TFieldValues, TContext, TTransformedValues> {}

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

export interface InputProperties extends React.InputHTMLAttributes<HTMLInputElement> {
  name: string;
  id: string;
  label?: string;
  desc?: string;
}

function FormInput({ ...props }: InputProperties) {
  const { onChange, name, label, desc, className, ...rest } = props;
  const form = useFormContext();

  return (
    <Controller
      name={name}
      control={form.control}
      render={({ field: { onChange: formOnChange, ...field }, fieldState }) => (
        <Field data-invalid={fieldState.invalid} className={className}>
          {label && <FieldLabel htmlFor={field.name}>{label}</FieldLabel>}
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
          {desc && (
            <FieldDescription className="text-xs">{desc}</FieldDescription>
          )}
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
}

export interface TextAreaPropeties extends React.InputHTMLAttributes<HTMLTextAreaElement> {
  name: string;
  id: string;
  label?: string;
  resize?: boolean;
}

function FormTextArea({ onChange, resize, ...props }: TextAreaPropeties) {
  const { name, label, className, ...rest } = props;
  const form = useFormContext();

  return (
    <Controller
      name={name}
      control={form.control}
      render={({ field: { onChange: formOnChange, ...field }, fieldState }) => (
        <Field data-invalid={fieldState.invalid} className={className}>
          {label && <FieldLabel htmlFor={field.name}>{label}</FieldLabel>}
          <Textarea
            {...rest}
            {...field}
            id={field.name}
            aria-invalid={fieldState.invalid}
            onChange={(e) => {
              formOnChange(e);
              if (onChange) onChange(e);
            }}
            className={cn(!resize && "resize-none", "min-h-4 h-full")}
          />
          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
}

const Form = Object.assign(FormComponent, {
  Input: FormInput,
  TextArea: FormTextArea,
});

export default Form;
