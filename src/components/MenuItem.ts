import type { Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type MenuItem = MuiComponents["MuiMenuItem"];

declare module "@mui/material/MenuItem" {}

export default function menuItem(theme: Theme): MenuItem {
  return {
    styleOverrides: {
      root: {
        // "--mui-button-base-focus-ring-enable": 0,
      },
    },
  };
}
