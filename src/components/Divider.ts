import type { Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type Divider = MuiComponents["MuiDivider"];

export default function divider(theme: Theme): Divider {
  return {
    styleOverrides: {
      root: {
        borderColor: theme.palette.outline.main,
        backgroundColor: theme.palette.outline.main,
      },
    },
  };
}
