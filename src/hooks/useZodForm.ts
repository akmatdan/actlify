import { UseMutateFunction } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z, { ZodSchema } from "zod";

// Define a more specific type for the mutation function expected
type MutationFn<TData = unknown, TVariables = void> = (
  variables: TVariables,
  options?: {
    // Making options optional, though useMutation doesn't use them here
    onSuccess?: (data: TData, variables: TVariables, context: unknown) => void;
    onError?: (error: Error, variables: TVariables, context: unknown) => void;
    onSettled?: (
      data: TData | undefined,
      error: Error | null,
      variables: TVariables,
      context: unknown
    ) => void;
  }
) => void | Promise<TData>; // Allow void or promise return

const useZodForm = <TVariables extends z.ZodType<any, any>>(
  schema: TVariables,
  // Use the more specific MutationFn type
  mutation: MutationFn<unknown, z.infer<TVariables>>,
  defaultValues?: z.infer<TVariables>
) => {
  const {
    register,
    watch,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: defaultValues,
  });

  // Simplified onSubmit: Call mutation directly with values
  const onFormSubmit = handleSubmit((values) => {
    mutation(values); // Pass only values
    // The reset logic will be handled in the useMutation's onSuccess callback
  });

  // Return reset along with other form utilities
  return { register, watch, reset, onFormSubmit, errors };
};
export default useZodForm;
