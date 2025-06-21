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
}

export default function button(theme: Theme): Button {
  return {
    styleOverrides: {
      root: {
        borderRadius: "50px",
        textTransform: "none",
      },
      outlined: {
        borderColor: theme.palette.outline.main,
      },
    },
    variants: [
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
    ],
    defaultProps: {
      // Already shown from outline in ButtonBase.
      focusRipple: false,
    },
  };
}
