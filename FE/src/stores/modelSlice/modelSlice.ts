import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { LmRespone } from "@/types/components";

interface ModelState {
  currentModel: LmRespone | null;
}

const initialState: ModelState = {
  currentModel: null,
};

const modelSlice = createSlice({
  name: "models",
  initialState,
  reducers: {
    setModelsRespon(state, action: PayloadAction<LmRespone | null>) {
      state.currentModel = action.payload;
    },
    clearModels(state) {
      state.currentModel = null;
    },
  },
});
export const { setModelsRespon, clearModels } = modelSlice.actions;
export default modelSlice.reducer;
