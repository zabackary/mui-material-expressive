import type { Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type IconButton = MuiComponents["MuiIconButton"];

declare module "@mui/material/IconButton" {}

export default function iconButton(theme: Theme): IconButton {
  return {
    styleOverrides: {
      root: {
        padding: theme.spacing(1),
      },
    },
    defaultProps: {
      color: "inherit",
    },
  };
}
