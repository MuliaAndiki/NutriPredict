import { X } from "lucide-react";
import dynamic from "next/dynamic";
import { useMemo } from "react";

import PopUp from "@/core/components/pop-up";
import { LmRespone, popUpInterface } from "@/types/components";
import { FormGenerate } from "@/types/form";

import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Separator } from "../ui/separator";

const Layer = dynamic(() => import("@/components/layer/FloatingLines"), {
  ssr: false,
});

interface HomeProps {
  popUp: popUpInterface;
  setPopUp: React.Dispatch<React.SetStateAction<popUpInterface>>;
  isPending: boolean;
  formGenerate: FormGenerate;
  setFormGenerate: React.Dispatch<React.SetStateAction<FormGenerate>>;
  onGenerate: () => void;
  lmRespone: LmRespone;
}

const HomeHeroSection: React.FC<HomeProps> = ({
  popUp,
  setPopUp,
  formGenerate,
  isPending,
  setFormGenerate,
  onGenerate,
  lmRespone,
}) => {
  const memoLayer = useMemo(() => {
    return (
      <Layer
        enabledWaves={["top", "middle", "bottom"]}
        lineCount={[10, 15, 20]}
        lineDistance={[14, 12, 10]}
        bendRadius={5.0}
        bendStrength={-0.5}
        interactive={true}
        parallax={true}
      />
    );
  }, []);

  return (
    <view>
      <div className="w-full min-h-screen flex justify-center items-center relative">
        <div className="absolute w-full h-full z-[-1]">{memoLayer}</div>
        {!lmRespone ? (
          <div className="">
            <h1 className="text-9xl font-extrabold text-slate-800">
              NutriPredict
            </h1>
            <p className="text-slate-700 font-light text-2xl text-center">
              Cari Kebutuhan Gizi Kamu Disini
            </p>
            <div className="w-full border max-w-9xl">
              <Button className="w-full" onClick={() => setPopUp("promt")}>
                Masukkan Protein Kebutuhan Proteinmu
              </Button>
            </div>
          </div>
        ) : (
          <view className="w-full h-full">
            <div className="w-full flex justify-center items-center flex-col">
              <h1 className="text-5xl font-extrabold text-slate-800">
                NutriPredict
              </h1>
              <div className=" bg-white/10 backdrop-blur-md border border-white/30 shadow-md p-6 rounded-xl w-full max-w-7xl max-h-[90vh] m-10">
                <div className="w-full h-full ">
                  <div className="mb-6">
                    <h2 className="text-3xl font-bold text-slate-900">
                      Hasil Prediksi
                    </h2>
                    <p className="text-2xl font-semibold text-blue-600 mt-1 uppercase">
                      {lmRespone.prediction.replace("_", " ")}
                    </p>
                  </div>

                  <div className="mb-8">
                    <h3 className="text-xl font-bold text-slate-800">
                      Penjelasan Model
                    </h3>
                    <p className="text-slate-700 mt-2 leading-relaxed">
                      {lmRespone.reasoning}
                    </p>
                  </div>

                  <Separator className="my-6" />

                  <div className="mb-10">
                    <h3 className="text-xl font-bold text-slate-800">
                      Makanan Paling Mirip
                    </h3>

                    <div className="mt-4 flex gap-4 items-center bg-white/20 p-4 rounded-xl shadow-md">
                      <img
                        src={lmRespone.most_similar_food.image}
                        className="w-28 h-28 object-cover rounded-xl shadow-md"
                        alt={lmRespone.most_similar_food.name}
                      />

                      <div>
                        <p className="text-lg font-semibold text-slate-900">
                          {lmRespone.most_similar_food.name}
                        </p>
                        <p className="text-slate-700 text-sm">
                          Similarity:{" "}
                          <span className="font-bold text-green-600">
                            {(
                              lmRespone.most_similar_food.similarity_score! *
                              100
                            ).toFixed(1)}
                            %
                          </span>
                        </p>
                        <p className="text-sm text-slate-600">
                          Calories: {lmRespone.most_similar_food.calories} kcal
                          • Protein: {lmRespone.most_similar_food.proteins} g
                        </p>
                      </div>
                    </div>
                  </div>

                  <Separator className="my-6" />

                  <h3 className="text-xl font-bold text-slate-800">
                    Top 3 Makanan Mirip
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                    {lmRespone.top_3_similar_foods.map((item: any) => (
                      <div
                        key={item.id}
                        className="bg-white/20 backdrop-blur-md p-4 rounded-xl shadow-md hover:scale-[1.03] transition"
                      >
                        <img
                          src={item.image}
                          className="w-full h-40 object-cover rounded-md"
                          alt={item.name}
                        />
                        <h4 className="mt-3 text-lg font-bold text-slate-900">
                          {item.name}
                        </h4>
                        <p className="text-sm text-slate-600">
                          Similarity:{" "}
                          <span className="font-bold text-green-600">
                            {(item.similarity_score * 100).toFixed(1)}%
                          </span>
                        </p>
                        <p className="text-sm text-slate-600">
                          {item.calories} kcal • Protein {item.proteins} g
                        </p>
                      </div>
                    ))}
                  </div>

                  <Separator className="my-6" />
                </div>
              </div>
            </div>
          </view>
        )}
      </div>
      <PopUp isOpen={popUp === "promt"} onClose={() => setPopUp(null)}>
        <view className="w-full h-full">
          <div className="w-full flex justify-center items-center flex-col">
            <div className="w-full flex justify-between items-center">
              <h1 className="text-2xl font-bold ">Promt</h1>
              <X className="cursor-pointer" onClick={() => setPopUp(null)} />
            </div>
            <Separator />
            <div className="w-full">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onGenerate();
                }}
              >
                <label className="text-lg font-semibold">Calori:</label>
                <Input
                  type="number"
                  inputMode="numeric"
                  value={formGenerate.calories}
                  onChange={(e) =>
                    setFormGenerate((prev) => ({
                      ...prev,
                      calories: Number(e.target.value),
                    }))
                  }
                />
                <label className="text-lg font-semibold">Protein:</label>
                <Input
                  type="number"
                  value={formGenerate.proteins}
                  inputMode="numeric"
                  onChange={(e) =>
                    setFormGenerate((prev) => ({
                      ...prev,
                      proteins: Number(e.target.value),
                    }))
                  }
                />
                <label className="text-lg font-semibold">Fat:</label>
                <Input
                  type="number"
                  inputMode="numeric"
                  value={formGenerate.fat}
                  onChange={(e) =>
                    setFormGenerate((prev) => ({
                      ...prev,
                      fat: Number(e.target.value),
                    }))
                  }
                />
                <label className="text-lg font-semibold">Karbohidrat:</label>
                <Input
                  type="number"
                  inputMode="numeric"
                  value={formGenerate.carbohydrate}
                  onChange={(e) =>
                    setFormGenerate((prev) => ({
                      ...prev,
                      carbohydrate: Number(e.target.value),
                    }))
                  }
                />
                <div className="w-full mt-4">
                  <Button type="submit" className="w-full" disabled={isPending}>
                    {isPending ? "wait" : "generate"}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </view>
      </PopUp>
    </view>
  );
};

export default HomeHeroSection;
