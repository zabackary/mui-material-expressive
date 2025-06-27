import type { Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type ListItemButton = MuiComponents["MuiListItemButton"];

declare module "@mui/material/ListItemButton" {}

export default function listItemButton(theme: Theme): ListItemButton {
  return {
    styleOverrides: {
      root: {
        "&.Mui-selected": {
          color: theme.palette.onSecondaryContainer.main,
          background: theme.palette.secondaryContainer.main,
          "& > .MuiListItemText-root > .MuiListItemText-primary": {
            fontWeight: "bold",
          },
        },
        // "--mui-button-base-focus-ring-offset": "0px",
        // "--mui-button-base-focus-ring-radius": "4px",
        // "--mui-button-base-focus-ring-outer": 0,
      },
    },
  };
}
