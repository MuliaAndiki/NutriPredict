import PredictMutation from "./predict/mutation";
import { usePredictionQuery } from "./predict/query";

export const useService = () => ({
  Predict: {
    mutation: PredictMutation,
    query: usePredictionQuery,
  },
});
export default useService;
