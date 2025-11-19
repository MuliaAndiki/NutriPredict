import pandas as pd
import pickle

model = pickle.load(open("../saves/model.pkl", "rb"))
scaler = pickle.load(open("../saves/scaler.pkl", "rb"))
df = pd.read_csv("../archive/nutrition.csv")
nutri_cols = ["calories", "proteins", "fat", "carbohydrate"]