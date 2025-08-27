import { Button, ThemeProvider } from "@mui/material";
import type { Style } from "../../types";
import { useMuiTheme } from "../../hooks/useMuiTheme";

export default function MuiButton({
  event,
  title,
  style,
  margin,
}: {
  event: () => void;
  title: string;
  style: Style;
  margin?: string;
}) {
  const theme = useMuiTheme(style);
  return (
    <ThemeProvider theme={theme}>
      <Button onClick={event} variant="outlined" sx={{ margin }}>
        {title}
      </Button>
    </ThemeProvider>
  );
}
