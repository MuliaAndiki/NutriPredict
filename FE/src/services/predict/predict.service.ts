import { TResponse } from "@/pkg/react-query/mutation-wrapper.type";
import { FormGenerate } from "@/types/form";
import AxiosClient from "@/utils/axios.client";

class PredictApi {
  async Predict(payload: FormGenerate): Promise<TResponse<any>> {
    const res = await AxiosClient.post("/predict", payload);
    return res.data;
  }
  async getPredictById(id: string): Promise<TResponse<any>> {
    const res = await AxiosClient.get(`/food/${id}`);
    return res.data;
  }
}
export default PredictApi;
