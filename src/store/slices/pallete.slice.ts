import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { constants } from "../../constants";
import type { Style, TPalleteMode } from "../../types";

const palleteSlice = createSlice({
  name: "pallete",
  initialState: constants.initialPallete,
  reducers: {
    modificateCustom: (state, action: PayloadAction<Style>) => {
      state.custom = action.payload;
    },
    modificateFontSize: (
      state,
      action: PayloadAction<{ mode: TPalleteMode; value: string }>
    ) => {
      const { mode, value } = action.payload;
      state[mode].fontSize = value;
    },
    modificateFontFamily: (
      state,
      action: PayloadAction<{ mode: TPalleteMode; value: string }>
    ) => {
      const { mode, value } = action.payload;
      state[mode].fontFamily = value;
    },
  },
});

export const { modificateCustom, modificateFontSize, modificateFontFamily } =
  palleteSlice.actions;
export default palleteSlice.reducer;
