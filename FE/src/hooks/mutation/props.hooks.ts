import PredictMutation from "./predict/mutation";

export const useService = () => ({
  Predict: {
    mutation: PredictMutation,
  },
});
export default useService;
