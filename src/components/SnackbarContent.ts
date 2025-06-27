import type { Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type SnackbarContent = MuiComponents["MuiSnackbarContent"];

declare module "@mui/material/SnackbarContent" {}

export default function snackbarContent(theme: Theme): SnackbarContent {
  return {
    styleOverrides: {
      root: {
        backgroundColor: theme.palette.inverseSurface.main,
      },
      message: {
        color: theme.palette.inverseOnSurface.main,
      },
      action: {
        color: theme.palette.inversePrimary.main,
      },
    },
  };
}
