import type { Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type Dialog = MuiComponents["MuiDialog"];

declare module "@mui/material/Dialog" {}

export default function dialog(theme: Theme): Dialog {
  return {
    styleOverrides: {
      paper: {
        borderRadius: "24px",
        paddingTop: "8px",
        paddingBottom: "16px",
        background: theme.palette.surfaceContainerHigh.main,
        boxShadow: "none",
      },
      paperFullScreen: {
        borderRadius: 0,
        background: theme.palette.surfaceContainerHigh.main,
      },
    },
  };
}
