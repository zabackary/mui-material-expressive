import { darken, type Theme } from "@mui/material";
import type { MuiComponents } from ".";

// Accordions don't exist in Material 3, so this is my best guess as to what
// they would look like if they did.
// It doesn't follow the paper styling but uses a rounded design.

export type Accordion = MuiComponents["MuiAccordion"];

declare module "@mui/material/Accordion" {}

export default function accordion(theme: Theme): Accordion {
  return {
    styleOverrides: {
      root: {
        "&:before": {
          display: "none",
        },
        "&.Mui-disabled": {
          backgroundColor: theme.palette.inverseOnSurface.main,
          color: theme.palette.inverseSurface.main,
        },
        borderRadius: "32px !important",
        marginBottom: 8,
        transition: theme.transitions.create([
          "border-radius",
          "margin",
          "background",
        ]),
        boxShadow: "none",
        backgroundColor: theme.palette.surfaceContainerHighest.main,
        "&.Mui-expanded": {
          borderRadius: "16px !important",
        },
        "&:hover": {
          backgroundColor: darken(
            theme.palette.surfaceContainerHighest.main,
            0.05
          ),
        },
      },
    },
  };
}
