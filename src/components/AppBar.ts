import type { Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type AppBar = MuiComponents["MuiAppBar"];

declare module "@mui/material/Accordion" {}

export default function appBar(theme: Theme): AppBar {
  return {
    styleOverrides: {
      root: {
        background: theme.palette.surfaceContainer.main,
        color: theme.palette.surfaceContainer.contrastText,
        transition: theme.transitions.create(
          ["background-color", "box-shadow", "color"],
          {
            duration: theme.transitions.duration.short,
          }
        ),
        boxShadow: "none",
      },
      colorDefault: {
        background: theme.palette.surfaceContainer.main,
        color: theme.palette.surfaceContainer.contrastText,
        transition: theme.transitions.create(
          ["background-color", "box-shadow", "color"],
          {
            duration: theme.transitions.duration.short,
          }
        ),
      },
      colorPrimary: {
        background: theme.palette.surfaceContainer.main,
        color: theme.palette.surfaceContainer.contrastText,
        transition: theme.transitions.create(
          ["background-color", "box-shadow", "color"],
          {
            duration: theme.transitions.duration.short,
          }
        ),
      },
    },
  };
}
