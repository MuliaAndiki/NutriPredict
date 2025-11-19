from flask import Flask, request, jsonify
from app import app
from config import df,model,nutri_cols,scaler
import numpy as np
from sklearn.metrics.pairwise import cosine_similarity
from reasoning import generate_reasoning
import pandas as pd

# Post Endpoint
@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()

        # Validasi input
        for field in nutri_cols:
            if field not in data:
                return jsonify({"error": f"Missing field: {field}"}), 400

        # Convert input ke DataFrame
        input_df = pd.DataFrame([{
            "calories": float(data["calories"]),
            "proteins": float(data["proteins"]),
            "fat": float(data["fat"]),
            "carbohydrate": float(data["carbohydrate"])
        }])
        scaled = scaler.transform(input_df)
        pred = model.predict(scaled)[0]
        probs = model.predict_proba(scaled)[0]
        prob_dict = {cls: float(prob) for cls, prob in zip(model.classes_, probs)}
        df_scaled = scaler.transform(df[nutri_cols])
        similarity_scores = cosine_similarity(scaled, df_scaled)[0]
        top3_idx = similarity_scores.argsort()[-3:][::-1]
        similar_food = df.iloc[top3_idx[0]].to_dict()
        similar_food["similarity_score"] = float(similarity_scores[top3_idx[0]])
        top_3_similar = []
        for idx in top3_idx:
            item = df.iloc[idx].to_dict()
            item["similarity_score"] = float(similarity_scores[idx])
            top_3_similar.append(item)
        reasoning = generate_reasoning(input_df.iloc[0].to_dict(), pred, prob_dict, similar_food)

        return jsonify({
            "data":{
                "input": data,
                "prediction": pred,
                "probabilities": prob_dict,
                "most_similar_food": similar_food,
                "top_3_similar_foods": top_3_similar,
                "reasoning": reasoning
            }
           
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


# Get Endpoint
@app.route("/", methods=["GET"])
def home():
    return jsonify({"message": "Nutrition Model API is running"})

# GET FOOD BY ID
@app.route("/food/<int:food_id>", methods=["GET"])
def get_food_by_id(food_id):
    try:
        # cari data berdasarkan id
        row = df[df["id"] == food_id]

        if row.empty:
            return jsonify({"error": "Food ID not found"}), 404

        # convert ke dict
        food_data = row.iloc[0].to_dict()

        return jsonify({
            "food": food_data
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500