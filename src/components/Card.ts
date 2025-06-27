import { alpha, type Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type Card = MuiComponents["MuiCard"];

declare module "@mui/material/Card" {}

export default function card(theme: Theme): Card {
  return {
    styleOverrides: {
      root: {
        borderRadius: "20px",
      },
    },
    variants: [
      {
        props: { variant: "elevation" },
        style: {
          boxShadow: theme.shadows[1],
          backgroundColor: alpha(theme.palette.primary.main, 0.05),
        },
      },
      {
        props: { variant: "filled" },
        style: {
          backgroundColor: theme.palette.surfaceVariant.main,
        },
      },
      {
        props: { variant: "outlined" },
        style: {
          backgroundColor: theme.palette.surface.main,
          borderColor: theme.palette.outline.main,
        },
      },
    ],
  };
}
