import { alpha, type Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type Chip = MuiComponents["MuiChip"];

declare module "@mui/material/Chip" {
  interface ChipPropsVariantOverrides {
    outlined: true;
    elevated: true;
    tonal: true;
  }
  interface ChipPropsColorOverrides {
    tertiary: true;
  }
}

export default function chip(theme: Theme): Chip {
  return {
    variants: [
      {
        props: { variant: "elevated" },
        style: {
          boxShadow: theme.shadows[1],
        },
      },
      {
        props: { variant: "outlined" },
        style: {
          border: `1px solid ${theme.palette.outline.main}`,
        },
      },
      {
        props: { variant: "tonal" },
        style: {
          backgroundColor: theme.palette.secondaryContainer.main,
        },
      },
      {
        props: { color: "tertiary" },
        style: {
          backgroundColor: theme.palette.tertiaryContainer.main,
        },
      },
    ],
    styleOverrides: {
      root: {
        borderRadius: "8px",
        "--mui-button-base-focus-ring-radius": "8px",
      },
      icon: {
        marginLeft: "8px",
        height: "18px",
        width: "18px",
        color: theme.palette.primary.main,
      },
      label: {
        paddingLeft: "16px",
        paddingRight: "16px",
      },
      filled: {
        backgroundColor: alpha(theme.palette.primary.main, 0.08),
      },
    },
  };
}
