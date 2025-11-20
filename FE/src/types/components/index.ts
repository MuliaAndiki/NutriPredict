export type popUpInterface = "promt" | null;

export interface LmRespone {
  input: {
    calories: number | undefined;
    carbohydrate: number | undefined;
    fat: number | undefined;
    proteins: number | undefined;
  };
  most_similar_food: {
    calories: number | undefined;
    carbohydrate: number | undefined;
    fat: number | undefined;
    id: number | undefined;
    image: string;
    name: string;
    proteins: number | undefined;
    similarity_score: number | undefined;
  };
  prediction: string;
  probabilities: {
    high_carbo: number | undefined;
    high_fat: number | undefined;
    high_protein: number | undefined;
    low_nutrition: number | undefined;
  };
  reasoning: string;
  top_3_similar_foods: [
    {
      calories: number | undefined;
      carbohydrate: number | undefined;
      fat: number | undefined;
      id: number | undefined;
      image: string;
      name: string;
      proteins: number | undefined;
      similarity_score: number | undefined;
    },
  ];
}

export interface PredictRespon {
  calories: number;
  carbohydrate: number;
  fat: number;
  id: number;
  image: string;
  name: string;
  proteins: number;
}
