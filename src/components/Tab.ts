import type { Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type Tab = MuiComponents["MuiTab"];

declare module "@mui/material/Tab" {}

export default function tab(theme: Theme): Tab {
  return {
    styleOverrides: {
      root: {
        textTransform: "none",
        margin: "0 16px",
        minWidth: 0,
        padding: 0,
        [theme.breakpoints.up("md")]: {
          padding: 0,
          minWidth: 0,
        },
      },
    },
  };
}
