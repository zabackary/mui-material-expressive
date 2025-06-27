import type { Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type Tabs = MuiComponents["MuiTabs"];

declare module "@mui/material/Tabs" {}

export default function tabs(theme: Theme): Tabs {
  return {
    styleOverrides: {
      root: {
        marginLeft: theme.spacing(1),
      },
      indicator: {
        height: 3,
        borderTopLeftRadius: 3,
        borderTopRightRadius: 3,
      },
    },
  };
}
