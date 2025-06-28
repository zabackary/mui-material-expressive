import { alpha, type Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type Button = MuiComponents["MuiButton"];

declare module "@mui/material/Button" {
  interface ButtonPropsVariantOverrides {
    elevated: true;
    filled: true;
    tonal: true;
  }
  interface ButtonPropsColorOverrides {
    tertiary: true;
    surface: true;
  }
  interface ButtonPropsSizeOverrides {
    extraSmall: true;
    small: true;
    medium: true;
    large: true;
    extraLarge: true;
  }
}

export default function button(theme: Theme): Button {
  return {
    styleOverrides: {
      root: {
        borderRadius: "50px",
        transition: theme.transitions.create([
          "border-radius",
          "box-shadow",
          "background-color",
          "border-color",
        ]),
        textTransform: "none",
      },
      outlined: {
        borderColor: theme.palette.outline.main,
      },
    },
    variants: [
      {
        props: { size: "extraSmall" },
        style: {
          height: "32px",
          padding: "0 12px",
          fontSize: "14px",
          "&:active": {
            borderRadius: "8px",
          },
        },
      },
      {
        props: { size: "small" },
        style: {
          height: "40px",
          padding: "0 12px",
          fontSize: "16px",
          "&:active": {
            borderRadius: "8px",
          },
        },
      },
      {
        props: { size: "medium" },
        style: {
          height: "56px",
          padding: "0 24px",
          fontSize: "16px",
          "&:active": {
            borderRadius: "12px",
          },
        },
      },
      {
        props: { size: "large" },
        style: {
          height: "96px",
          padding: "0 48px",
          fontSize: "24px",
          "&:active": {
            borderRadius: "16px",
          },
        },
      },
      {
        props: { size: "extraLarge" },
        style: {
          height: "136px",
          padding: "0 64px",
          fontSize: "32px",
          "&:active": {
            borderRadius: "16px",
          },
        },
      },
      {
        props: { variant: "elevated" },
        style: {
          boxShadow: theme.shadows[1],
          background: alpha(theme.palette.primary.main, 0.05),
          color: theme.palette.primary.main,
          "&:hover": {
            background: alpha(theme.palette.primary.main, 0.15),
          },
          "&.Mui-disabled": {
            background: alpha(theme.palette.primary.main, 0.12),
            color: alpha(theme.palette.primary.main, 0.38),
          },
        },
      },
      {
        props: { variant: "filled" },
        style: {
          background: theme.palette.primary.main,
          color: theme.palette.onPrimary.main,
          "&:hover": {
            boxShadow: theme.shadows[1],
            background: alpha(theme.palette.primary.main, 0.85),
          },
          "&.Mui-disabled": {
            background: alpha(theme.palette.primary.main, 0.12),
            color: alpha(theme.palette.primary.main, 0.38),
          },
        },
      },
      {
        props: { variant: "tonal" },
        style: {
          background: theme.palette.secondaryContainer.main,
          color: theme.palette.onSecondaryContainer.main,
          "&:hover": {
            boxShadow: theme.shadows[1],
            background: alpha(theme.palette.secondaryContainer.main, 0.8),
          },
          "&.Mui-disabled": {
            background: alpha(theme.palette.secondaryContainer.main, 0.12),
            color: alpha(theme.palette.secondaryContainer.main, 0.38),
          },
        },
      },
      // Internal variant for ButtonGroup
      {
        // @ts-ignore internal
        props: { variant: "connected" },
        style: {
          background: theme.palette.secondaryContainer.main,
          color: theme.palette.onSecondaryContainer.main,
          "&:hover": {
            boxShadow: theme.shadows[1],
            background: alpha(theme.palette.secondaryContainer.main, 0.8),
          },
          "&.Mui-disabled": {
            background: alpha(theme.palette.secondaryContainer.main, 0.12),
            color: alpha(theme.palette.secondaryContainer.main, 0.38),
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
