import dynamic from "next/dynamic";
import { useMemo } from "react";

import { PredictRespon } from "@/types/components";

import FallbackImage from "../fallback/image.fallback";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";

interface TopFoodProps {
  respone: PredictRespon;
  reset: () => void;
}

const Layer = dynamic(() => import("@/components/layer/FloatingLines"), {
  ssr: false,
});

const TopFoodHeroSection: React.FC<TopFoodProps> = ({ respone, reset }) => {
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
        <div className=" bg-white/10 backdrop-blur-md border border-white/30 shadow-md p-4 lg:p-6 rounded-xl w-full max-w-7xl max-h-[90vh] overflow-y-auto lg:overflow-y-hidden ">
          <div className="w-full flex flex-col">
            <h1 className="text-3xl font-semibold text-slate-800">
              Document: {respone.id}
            </h1>
            <Separator className="my-4" />
            <div className="w-full flex justify-between items-center">
              <div className="w-full flex gap-4">
                <FallbackImage
                  alt="pitch"
                  src={respone.image}
                  width={200}
                  height={200}
                  className="object-cover aspect-square rounded-lg"
                />
                <div className="w-full flex flex-col justify-start items-start ">
                  <h1 className="text-2xl font-bold text-slate-800">
                    {respone.name}
                  </h1>
                  <p className="text-lg text-slate-800 font-bold">
                    Calori:
                    <span className="text-green-500">{respone.calories}g</span>
                  </p>
                  <p className="text-lg text-slate-800 font-bold">
                    Karbo:
                    <span className="text-green-500">
                      {respone.carbohydrate}g
                    </span>
                  </p>
                  <p className="text-lg text-slate-800 font-bold">
                    Lemak:
                    <span className="text-green-500">{respone.fat}g</span>
                  </p>
                  <p className="text-lg text-slate-800 font-bold">
                    Proteins:
                    <span className="text-green-500">{respone.proteins}g</span>
                  </p>
                  <Button variant={"glassmor"} onClick={() => reset()}>
                    Reset
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </view>
  );
};
export default TopFoodHeroSection;
