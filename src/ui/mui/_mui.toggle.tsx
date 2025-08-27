import { ThemeProvider, ToggleButton, ToggleButtonGroup } from "@mui/material";
import type { Style } from "../../types";

import type React from "react";
import { useMuiTheme } from "../../hooks/useMuiTheme";

type Props<T extends string> = {
  style: Style;
  options: { value: T; content: React.ReactNode }[];
  state: any;
  onChange: (value: any) => void;
};

export default function MuiToggle<T extends string>({
  style,
  options,
  state,
  onChange,
}: Props<T>) {
  const theme = useMuiTheme(style);

  const ToggleElem = (content: React.ReactNode, value: string) => {
    return <ToggleButton value={value}>{content}</ToggleButton>;
  };

  return (
    <ThemeProvider theme={theme}>
      <ToggleButtonGroup
        onChange={(_, v: T) => {
          if (v !== state) onChange(v);
        }}
        exclusive
        value={state}
      >
        {options.map((elem) => ToggleElem(elem.content, elem.value))}
      </ToggleButtonGroup>
    </ThemeProvider>
  );
}
