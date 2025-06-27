import type { Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type Alert = MuiComponents["MuiAlert"];

declare module "@mui/material/Alert" {}

export default function alert(theme: Theme): Alert {
  return {
    styleOverrides: {
      root: {
        borderRadius: 32,
      },
      icon: {
        alignItems: "center",
      },
    },
  };
}
