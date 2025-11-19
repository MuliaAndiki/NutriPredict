def generate_reasoning(input_data, pred_label, prob_dict, similar_food):
    calories = input_data["calories"]
    proteins = input_data["proteins"]
    fat = input_data["fat"]
    carbo = input_data["carbohydrate"]

    explanation = []

    dominant = max(
        [("fat", fat), ("proteins", proteins), ("carbohydrate", carbo)],
        key=lambda x: x[1]
    )[0]

    if dominant == "fat":
        explanation.append("Kandungan lemak merupakan komponen paling tinggi, sehingga pola nutrisi mendekati makanan gorengan atau lauk berminyak.")
    elif dominant == "proteins":
        explanation.append("Dominasi protein menunjukkan kemiripan dengan makanan berbasis daging, ikan, atau lauk berprotein tinggi.")
    elif dominant == "carbohydrate":
        explanation.append("Karbohidrat mendominasi sehingga mirip makanan berbasis nasi, tepung, atau masakan yang mengandung pati tinggi.")
    model_conf = prob_dict[pred_label]
    if model_conf < 0.40:
        explanation.append(
            "Namun, tingkat keyakinan model rendah karena kombinasi nutrisinya tidak umum ditemukan dalam dataset."
        )
    if similar_food["similarity_score"] < 0.75:
        explanation.append(
            "Selain itu, tidak ada makanan dalam dataset dengan kemiripan nutrisi yang kuat, sehingga hasilnya bersifat estimasi."
        )
    explanation.append(
        f"Secara keseluruhan, prediksi menunjukkan kategori **{pred_label}** berdasarkan distribusi nutrisi tersebut."
    )
    if calories > 2000:
        explanation.append(
            "Nilai kalori sangat tinggi, kemungkinan merupakan makanan porsi besar atau input tidak sesuai skala dataset."
        )

    return " ".join(explanation)
