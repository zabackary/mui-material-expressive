import type { Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type BottomNavigation = MuiComponents["MuiBottomNavigation"];

export default function bottomNavigation(theme: Theme): BottomNavigation {
  return {
    styleOverrides: {
      root: {
        height: "80px",
        background: theme.palette.surfaceContainer.main,
        color: theme.palette.surfaceContainer.contrastText,
      },
    },
  };
}
