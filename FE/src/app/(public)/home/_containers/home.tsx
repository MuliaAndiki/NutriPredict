"use client";

import { useState } from "react";

import HomeHeroSection from "@/components/section/home-hero-section";
import NavLayout from "@/core/layouts/nav.layout";
import { useAppSelector } from "@/hooks/dispatch/dispatch";
import useService from "@/hooks/mutation/props.hooks";
import { useAppNameSpase } from "@/hooks/useNamespace";
import { setModelsRespon } from "@/stores/modelSlice/modelSlice";
import { popUpInterface } from "@/types/components";
import { FormGenerate } from "@/types/form";

export default function ContainerHome() {
  const [popUp, setPopUp] = useState<popUpInterface>(null);
  const namespace = useAppNameSpase();

  const curentDataModel = useAppSelector((state) => state.models.currentModel);
  const predict = useService().Predict.mutation.usePrediction();
  const [formGenerate, setFormGenerate] = useState<FormGenerate>({
    calories: undefined,
    carbohydrate: undefined,
    fat: undefined,
    proteins: undefined,
  });

  const handlePredict = () => {
    if (
      !formGenerate.calories ||
      !formGenerate.carbohydrate ||
      !formGenerate.fat ||
      !formGenerate.proteins
    ) {
      namespace.alert.toast({
        title: "warning",
        message: "colum tidak boleh kosong",
        icon: "warning",
      });
    } else {
      predict.mutate(formGenerate, {
        onSuccess: (res) => {
          const lmRespone = res.data;
          namespace.dispatch(setModelsRespon(lmRespone));
          setPopUp(null);
          setFormGenerate({
            calories: undefined,
            carbohydrate: undefined,
            fat: undefined,
            proteins: undefined,
          });
        },
      });
    }
  };

  return (
    <NavLayout>
      <main className={`w-full overflow-hidden `}>
        <HomeHeroSection
          popUp={popUp}
          setPopUp={setPopUp}
          formGenerate={formGenerate}
          setFormGenerate={setFormGenerate}
          isPending={predict.isPending}
          onGenerate={() => handlePredict()}
          lmRespone={curentDataModel!}
          namespace={namespace}
        />
      </main>
    </NavLayout>
  );
}
