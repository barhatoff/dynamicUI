import { useDispatch, useSelector } from "react-redux";
import type { ThemeOptions } from "../types";
import { selectTheme } from "../store/selectors";
import { modificateCustom } from "../store/slices/pallete.slice";

export const useThemeCustomizer = () => {
  const { pallete } = useSelector(selectTheme);
  const initialPallete = pallete.custom;
  const dispatch = useDispatch();

  const setThemeValue = (target: ThemeOptions, value: string) => {
    let newPallete = { ...initialPallete, [target]: value };
    if (target === "content") newPallete = { ...newPallete, body: value };
    dispatch(modificateCustom(newPallete));
  };

  return { setThemeValue };
};
