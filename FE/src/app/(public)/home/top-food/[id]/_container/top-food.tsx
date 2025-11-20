"use client";
import { useParams } from "next/navigation";

import TopFoodHeroSection from "@/components/section/top-food-section";
import NavLayout from "@/core/layouts/nav.layout";
import useService from "@/hooks/mutation/props.hooks";
import { useAppNameSpase } from "@/hooks/useNamespace";
import { clearModels } from "@/stores/modelSlice/modelSlice";

const TopFoodContainer = () => {
  const params = useParams();
  const id = params.id as string;
  const predictAll = useService().Predict.query(id);
  const namespace = useAppNameSpase();

  const handleReset = () => {
    namespace.dispatch(clearModels());
    namespace.router.push("/");
  };

  return (
    <NavLayout>
      <main className="w-full overflow-hidden">
        <TopFoodHeroSection
          respone={predictAll.useGetPredictByID}
          reset={() => handleReset()}
        />
      </main>
    </NavLayout>
  );
};

export default TopFoodContainer;
