import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from ".";
import type { TPalleteMode } from "../types";

export const selectStyle = (state: RootState) => {
  const { pallete, mode } = state;
  return pallete[mode];
};

export const selectTheme = createSelector(
  (state: RootState) => state.pallete,
  (state: RootState) => state.mode,
  (pallete, mode) => ({ pallete, mode })
);

export const selectFontSize = (state: RootState, mode: TPalleteMode) => {
  const fontSize = state.pallete[mode].fontSize;
  const result = parseInt(fontSize.replace("px", ""));
  return result;
};
