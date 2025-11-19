import AuhtApi from "@/services/auth/auth.service";
import PredictApi from "@/services/predict/predict.service";
class Api {
  static Auth = new AuhtApi();
  static Predict = new PredictApi();
}

export default Api;
