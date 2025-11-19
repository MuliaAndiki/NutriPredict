import { useMutation } from "@tanstack/react-query";

import { useAppNameSpase } from "@/hooks/useNamespace";
import { TResponse } from "@/pkg/react-query/mutation-wrapper.type";
import Api from "@/services/props.service";
import { FormGenerate } from "@/types/form";

const usePredictMutation = {
  usePrediction() {
    const namespace = useAppNameSpase();
    return useMutation<TResponse<any>, Error, FormGenerate>({
      mutationFn: (payload) => Api.Predict.Predict(payload),
      onError: (err) => {
        console.error(err);
        namespace.alert.toast({
          title: "Failed",
          message: "Server Internal Error",
          icon: "error",
        });
      },
    });
  },
};

export default usePredictMutation;
