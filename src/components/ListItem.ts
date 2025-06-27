import type { Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type ListItem = MuiComponents["MuiListItem"];

declare module "@mui/material/ListItem" {}

export default function listItem(theme: Theme): ListItem {
  return {
    styleOverrides: {
      root: {
        paddingTop: 1,
        paddingBottom: 1,
        "& .MuiListItemButton-root": {
          paddingTop: 8,
          paddingBottom: 8,
        },
      },
    },
  };
}
