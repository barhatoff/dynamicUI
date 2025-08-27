import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  ThemeProvider,
} from "@mui/material";
import type { Style } from "../../types";
import { useMuiTheme } from "../../hooks/useMuiTheme";

type Props = {
  label: string;
  value: any;
  onChange: (v: any) => void;
  options: any;
  style: Style;
  classname?: string;
};

export default function MuiSelect({
  label,
  value,
  onChange,
  options,
  style,
  classname,
}: Props) {
  const theme = useMuiTheme(style);
  const Elem = (item: any, i: number) => {
    return (
      <MenuItem key={`mui_menu_item${i}`} value={item}>
        {item}
      </MenuItem>
    );
  };
  return (
    <ThemeProvider theme={theme}>
      <FormControl sx={{ width: "100%" }}>
        <InputLabel>{label}</InputLabel>
        <Select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          label={"Target"}
          className={classname}
        >
          {options.map((value: any, i: number) => Elem(value, i))}
        </Select>
      </FormControl>
    </ThemeProvider>
  );
}
