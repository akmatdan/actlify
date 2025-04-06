import {
  QueryFunction,
  QueryKey,
  UseQueryOptions,
  useQuery,
} from "@tanstack/react-query";

export const useQueryData = (
  queryKey: QueryKey,
  queryFn: QueryFunction,
  options?: Omit<UseQueryOptions, "queryKey" | "queryFn">
) => {
  const { data, isPending, isFetched, refetch, isFetching, error, isLoading } =
    useQuery({
      queryKey,
      queryFn,
      retry: 1,
      staleTime: 1000 * 60 * 5, // 5 minutes
      refetchOnWindowFocus: false,
      ...options,
    });
  return { data, isPending, isFetched, refetch, isFetching, error, isLoading };
};
