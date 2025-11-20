import { useQuery } from "@tanstack/react-query";

import Api from "@/services/props.service";

export function usePredictionQuery(id?: string) {
  const useGetPredictByID = useQuery({
    queryKey: ["predict"],
    queryFn: () => Api.Predict.getPredictById(id!),
    staleTime: 1000 * 600 * 5,
    enabled: !!id,
  });
  return {
    useGetPredictByID: useGetPredictByID.data?.data ?? "",
    isLoading: useGetPredictByID.isLoading,
    isError: useGetPredictByID.isError,
    fetchAll: () => {
      useGetPredictByID.refetch();
    },
  };
}
