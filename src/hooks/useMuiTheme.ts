import { createTheme, darken } from "@mui/material";
import { useMemo } from "react";
import { useSelector } from "react-redux";
import type { Style } from "../types";
import { selectFontSize, selectTheme } from "../store/selectors";
import type { RootState } from "../store";

export const useMuiTheme = (style: Style) => {
  const { mode } = useSelector(selectTheme);
  const fontSize = useSelector((state: RootState) =>
    selectFontSize(state, mode)
  );

  const theme = useMemo(
    () =>
      createTheme({
        typography: {
          fontSize: fontSize,
        },
        palette: {
          primary: {
            main: style.muiColor,
          },
          text: {
            primary: style.fontColor,
          },
          background: {
            paper: darken(style.content, 0.15),
          },
        },
        components: {
          MuiFormLabel: {
            styleOverrides: {
              root: { backgroundColor: style.content, paddingRight: 4 },
            },
          },
        },
      }),
    [fontSize, style]
  );

  return theme;
};
