import {
  FontFamilySelecter,
  LoremComponent,
  ThemeColorPicker,
  ThemeToggle,
} from "../ui/additionals";
import { useDispatch, useSelector } from "react-redux";
import { selectFontSize, selectTheme } from "../store/selectors";
import { modificateFontSize } from "../store/slices/pallete.slice";
import type { RootState } from "../store";
import { MuiFontSizeSlider } from "../ui/mui";

export default function Main() {
  const { mode } = useSelector(selectTheme);
  const fontSize = useSelector((state: RootState) =>
    selectFontSize(state, mode)
  );
  const dispatch = useDispatch();

  return (
    <div>
      <div className="flex h-15 items-center">
        <ThemeToggle />
        <div className="w-50 ml-5 mr-5">
          <MuiFontSizeSlider
            value={fontSize}
            onChange={(_, v) => {
              if (v) {
                dispatch(modificateFontSize({ mode, value: v + "px" }));
              }
            }}
          />
        </div>
        <FontFamilySelecter />
        <ThemeColorPicker />
      </div>
      <LoremComponent />
    </div>
  );
}
