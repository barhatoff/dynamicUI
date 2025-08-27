import { Box, Slider, Stack, ThemeProvider } from "@mui/material";

import FormatSizeIcon from "@mui/icons-material/FormatSize";
import { useSelector } from "react-redux";
import { selectStyle } from "../../../store/selectors";
import { useEffect, useState, type SyntheticEvent } from "react";
import { useMuiTheme } from "../../../hooks/useMuiTheme";

type Props = {
  onChange: (
    event: Event | SyntheticEvent<Element, Event>,
    value: number | number[]
  ) => void;
  value: number;
  margin?: string;
};

export default function MuiFontSizeSlider({ onChange, value, margin }: Props) {
  const style = useSelector(selectStyle);
  const theme = useMuiTheme(style);

  const [elemValue, setValue] = useState(value);

  useEffect(() => {
    setValue(value);
  }, [style]);

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ margin }}>
        <Stack spacing={2} direction="row" sx={{ alignItems: "center", mb: 1 }}>
          <FormatSizeIcon />
          <Slider
            defaultValue={value}
            value={elemValue}
            onChangeCommitted={onChange}
            onChange={(_, v) => setValue(v)}
            valueLabelDisplay="auto"
            step={2}
            min={4}
            max={24}
          />
        </Stack>
      </Box>
    </ThemeProvider>
  );
}
