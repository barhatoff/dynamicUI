import type { TMUIToggleOptions, TPalleteMode } from "../../types";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import TuneIcon from "@mui/icons-material/Tune";
import { MuiToggle } from "../mui";
import { useDispatch, useSelector } from "react-redux";
import { selectStyle, selectTheme } from "../../store/selectors";
import { setMode } from "../../store/slices/mode.slice";

export default function ThemeToggle() {
  const style = useSelector(selectStyle);
  const { mode } = useSelector(selectTheme);
  const dispatch = useDispatch();

  const toggleThemeOptions: TMUIToggleOptions<TPalleteMode>[] = [
    {
      value: "primary",
      content: <LightModeIcon color="primary" />,
    },
    {
      value: "dark",
      content: <DarkModeIcon color="primary" />,
    },
    {
      value: "custom",
      content: <TuneIcon color="primary" />,
    },
  ];

  return (
    <MuiToggle
      options={toggleThemeOptions}
      state={mode}
      style={style}
      onChange={(v) => {
        if (v) dispatch(setMode(v));
      }}
    />
  );
}
