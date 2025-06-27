import type { Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type CssBaseline = MuiComponents["MuiCssBaseline"];

declare module "@mui/material/CssBaseline" {}

export default function cssBaseline(theme: Theme): CssBaseline {
  return {
    defaultProps: {
      enableColorScheme: true,
    },
  };
}
