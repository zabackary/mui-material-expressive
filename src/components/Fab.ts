import { darken, lighten, type Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type Fab = MuiComponents["MuiFab"];

declare module "@mui/material/Fab" {
  interface FabPropsVariantOverrides {
    circular: false;
    standard: true;
  }
  interface FabPropsColorOverrides {
    primary: true;
    secondary: true;
    tertiary: true;
    surface: true;
    surfaceLowered: true;
  }
}

export default function fab(theme: Theme): Fab {
  return {
    styleOverrides: {
      root: {
        borderRadius: "18px",
        textTransform: "unset",
        boxShadow: theme.shadows[3],
        minHeight: "56px",
        "&:hover": {
          boxShadow: theme.shadows[4],
        },
      },
    },
    variants: [
      {
        props: { color: "primary" },
        style: {
          background: theme.palette.primaryContainer.main,
          color: theme.palette.onPrimaryContainer.main,
          "&:hover": {
            background:
              theme.palette.mode === "dark"
                ? lighten(theme.palette.primaryContainer.main, 0.08)
                : darken(theme.palette.primaryContainer.main, 0.08),
          },
        },
      },
      {
        props: { color: "secondary" },
        style: {
          background: theme.palette.secondaryContainer.main,
          color: theme.palette.onSecondaryContainer.main,
          "&:hover": {
            background:
              theme.palette.mode === "dark"
                ? lighten(theme.palette.secondaryContainer.main, 0.08)
                : darken(theme.palette.secondaryContainer.main, 0.08),
          },
        },
      },
      {
        props: { color: "tertiary" },
        style: {
          background: theme.palette.tertiaryContainer.main,
          color: theme.palette.onTertiaryContainer.main,
          "&:hover": {
            background:
              theme.palette.mode === "dark"
                ? lighten(theme.palette.tertiaryContainer.main, 0.08)
                : darken(theme.palette.tertiaryContainer.main, 0.08),
          },
        },
      },
      {
        props: { color: "surface" },
        style: {
          background: theme.palette.surfaceContainerHigh.main,
          color: theme.palette.primary.main,
          "&:hover": {
            background:
              theme.palette.mode === "dark"
                ? lighten(theme.palette.surfaceContainerHigh.main, 0.08)
                : darken(theme.palette.surfaceContainerHigh.main, 0.08),
          },
        },
      },
      {
        props: { color: "surfaceLowered" },
        style: {
          background: theme.palette.surfaceContainerLow.main,
          color: theme.palette.primary.main,
          boxShadow: theme.shadows[1],
          "&:hover": {
            background:
              theme.palette.mode === "dark"
                ? lighten(theme.palette.surfaceContainerLow.main, 0.08)
                : darken(theme.palette.surfaceContainerLow.main, 0.08),
          },
        },
      },
    ],
    defaultProps: {
      // Already shown from outline in ButtonBase.
      focusRipple: false,
    },
  };
}
