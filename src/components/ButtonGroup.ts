import type { Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type ButtonGroup = MuiComponents["MuiButtonGroup"];

declare module "@mui/material/ButtonGroup" {
  interface ButtonGroupPropsVariantOverrides {
    elevated: true;
    filled: true;
    tonal: true;
  }
  interface ButtonGroupColorOverrides {
    tertiary: true;
    surface: true;
  }
}

export default function buttonGroup(theme: Theme): ButtonGroup {
  return {};
}
