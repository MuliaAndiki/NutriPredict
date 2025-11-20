import { X } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useMemo } from "react";
import ReactMarkdown from "react-markdown";

import PopUp from "@/core/components/pop-up";
import { clearModels } from "@/stores/modelSlice/modelSlice";
import { LmRespone, popUpInterface } from "@/types/components";
import { FormGenerate } from "@/types/form";

import FallbackImage from "../fallback/image.fallback";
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
  namespace: any;
}

const HomeHeroSection: React.FC<HomeProps> = ({
  popUp,
  setPopUp,
  formGenerate,
  isPending,
  setFormGenerate,
  onGenerate,
  lmRespone,
  namespace,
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
        animationSpeed={0.8}
        mouseDamping={0.08}
        parallaxStrength={0.15}
        linesGradient={[
          "#FF0080",
          "#7928CA",
          "#007CF0",
          "#00DFD8",
          "#FF4D4D",
          "#F9CB28",
        ]}
        mixBlendMode="screen"
      />
    );
  }, []);

  return (
    <view>
      <div className="w-full min-h-screen flex justify-center items-center relative">
        <div className="absolute w-full h-full z-[-1]">{memoLayer}</div>
        {!lmRespone ? (
          <div className="">
            <h1 className="text-6xl lg:text-9xl font-extrabold bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              NutriPredict
            </h1>
            <p className="bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent font-light lg:text-4xl text-center ">
              Cari Kebutuhan Gizi Kamu Disini
            </p>
            <div className="w-full  max-w-9xl">
              <Button
                variant={"glassmor"}
                className="w-full bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent  font-extrabold"
                onClick={() => setPopUp("promt")}
              >
                Masukkan Protein Kebutuhan Proteinmu
              </Button>
            </div>
          </div>
        ) : (
          <div className="w-full flex justify-center items-center flex-col p-4 lg:p-0 mt-28 lg:mt-8 ">
            <h1 className="text-5xl font-extrabold text-slate-800">
              NutriPredict
            </h1>
            <div className=" bg-white/10 backdrop-blur-md border border-white/30 shadow-md p-4 lg:p-6 rounded-xl w-full max-w-7xl max-h-[90vh] overflow-y-auto lg:overflow-y-hidden ">
              <div className="w-full h-full ">
                <div className="mb-6">
                  <h2 className="text-4xl font-extrabold ">Hasil Prediksi</h2>
                  <p className="text-xl font-semibold  mt-1 uppercase">
                    {lmRespone.prediction.replace("_", " ")}
                  </p>
                </div>

                <div className="mb-2">
                  <h3 className="text-xl font-bold ">Penjelasan Model:</h3>

                  <p className=" mt-2 leading-relaxed">
                    <ReactMarkdown>{lmRespone.reasoning}</ReactMarkdown>
                  </p>
                </div>

                <Separator className="my-4" />

                <div className="mb-10">
                  <h3 className="text-xl font-bold text-white  ">
                    Makanan Paling Mirip
                  </h3>

                  <div className="mt-4 flex gap-4 items-center bg-white/20 p-4 rounded-xl shadow-md">
                    <FallbackImage
                      src={lmRespone.most_similar_food.image}
                      className=" object-cover rounded-xl aspect-square shadow-md"
                      alt={lmRespone.most_similar_food.name}
                      width={100}
                      height={100}
                    />

                    <div>
                      <p className="text-lg font-semibold text-slate-900">
                        {lmRespone.most_similar_food.name}
                      </p>
                      <p className="text-slate-700 text-sm">
                        Similarity:{" "}
                        <span className="font-bold text-green-600">
                          {(
                            lmRespone.most_similar_food.similarity_score! * 100
                          ).toFixed(1)}
                          %
                        </span>
                      </p>
                      <div className="text-sm ">
                        <div className="w-full flex text-slate-800">
                          <p>
                            Calories: {lmRespone.most_similar_food.calories}{" "}
                            kcal • Protein:
                          </p>
                          <p>{lmRespone.most_similar_food.proteins} g</p>
                        </div>
                        <div className="w-full flex text-slate-800">
                          <p>
                            Karbohidrat:{" "}
                            {lmRespone.most_similar_food.carbohydrate} g • Fat
                          </p>
                          <p className="">
                            {lmRespone.most_similar_food.fat} g
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <Separator className="my-3" />

                <h3 className="text-xl font-bold text-white">
                  Top 3 Makanan Mirip :
                </h3>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4 ">
                  {lmRespone.top_3_similar_foods.map((item: any) => (
                    <Link key={item.id} href={`/home/top-food/${item.id}`}>
                      <div className="bg-white/20 backdrop-blur-md p-4 rounded-xl shadow-md ">
                        <FallbackImage
                          src={item.image}
                          className=" object-cover rounded-md aspect-square"
                          alt={item.name}
                          width={100}
                          height={100}
                        />
                        <h4 className="mt-3 text-lg font-bold text-slate-900">
                          {item.name}
                        </h4>
                        <p className="text-sm text-slate-900">
                          Similarity:
                          <span className="font-bold text-lg text-green-600">
                            {(item.similarity_score * 100).toFixed(1)}%
                          </span>
                        </p>
                        <p className="text-sm text-slate-900">
                          {item.calories} kcal • Protein {item.proteins} g
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>

                <Separator className="my-2" />
                <div className="w-full flex gap-4">
                  <Button
                    variant={"glassmor"}
                    className="w-full flex-1"
                    onClick={() => {
                      namespace.dispatch(clearModels());
                    }}
                  >
                    Reset
                  </Button>
                  <Button
                    variant={"glassmor"}
                    className="w-full flex-1"
                    onClick={() => setPopUp("promt")}
                  >
                    Generate
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      <PopUp isOpen={popUp === "promt"} onClose={() => setPopUp(null)}>
        <view className="w-full h-full">
          <div className="w-full flex justify-center items-center flex-col">
            <div className="w-full flex justify-between items-center">
              <h1 className="text-2xl font-bold text-slate-800 ">Promt</h1>
              <X
                className="cursor-pointer text-slate-800"
                onClick={() => setPopUp(null)}
              />
            </div>
            <Separator />
            <div className="w-full">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onGenerate();
                }}
              >
                <label className="text-lg font-semibold text-slate-800">
                  Calori:
                </label>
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
                <label className="text-lg font-semibold text-slate-800">
                  Protein:
                </label>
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
                <label className="text-lg font-semibold text-slate-800">
                  Fat:
                </label>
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
                <label className="text-lg font-semibold text-slate-800">
                  Karbohidrat:
                </label>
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
                  <Button
                    variant={"glassmor"}
                    type="submit"
                    className="w-full"
                    disabled={isPending}
                  >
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
