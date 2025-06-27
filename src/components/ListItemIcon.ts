import type { Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type ListItemIcon = MuiComponents["MuiListItemIcon"];

declare module "@mui/material/ListItemIcon" {}

export default function listItemIcon(theme: Theme): ListItemIcon {
  return {
    styleOverrides: {
      root: {
        color: "inherit",
        minWidth: 32,
        "&.Mui-selected": {
          fontWeight: "bold",
        },
      },
    },
  };
}
