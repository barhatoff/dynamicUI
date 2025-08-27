import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { TPalleteMode } from "../../types";

const modeSlice = createSlice({
  name: "mode",
  initialState: "primary" as TPalleteMode,
  reducers: {
    setMode: (_, action: PayloadAction<TPalleteMode>) => {
      return action.payload;
    },
  },
});

export const { setMode } = modeSlice.actions;
export default modeSlice.reducer;
