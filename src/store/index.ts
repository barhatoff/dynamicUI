import { configureStore } from "@reduxjs/toolkit";
import palleteReducer from "./slices/pallete.slice";
import modeReducer from "./slices/mode.slice";

export const store = configureStore({
  reducer: {
    pallete: palleteReducer,
    mode: modeReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
