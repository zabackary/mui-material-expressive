import type { Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type Paper = MuiComponents["MuiPaper"];

declare module "@mui/material/Paper" {
  interface PaperPropsVariantOverrides {
    filled: true;
  }
}

export default function paper(theme: Theme): Paper {
  return {
    styleOverrides: {
      root: {},
      outlined: {
        borderColor: theme.palette.outline.main,
        background: theme.palette.surface.main,
      },
      // Mappings from images in this blog article
      // https://material.io/blog/tone-based-surface-color-m3
      elevation0: {
        background: theme.palette.surfaceContainerLowest.main,
        color: theme.palette.surfaceContainerLowest.contrastText,
      },
      elevation1: {
        background: theme.palette.surfaceContainerLow.main,
        color: theme.palette.surfaceContainerLow.contrastText,
      },
      elevation2: {
        background: theme.palette.surfaceContainer.main,
        color: theme.palette.surfaceContainer.contrastText,
      },
      elevation3: {
        background: theme.palette.surfaceContainerHigh.main,
        color: theme.palette.surfaceContainerHigh.contrastText,
      },
      elevation4: {
        background: theme.palette.surfaceContainerHigh.main,
        color: theme.palette.surfaceContainerHigh.contrastText,
      },
      ...Object.fromEntries(
        [...Array(25 - 5).keys()].map((elevation) => [
          `elevation${elevation + 5}`,
          {
            background: theme.palette.surfaceContainerHigh.main,
            color: theme.palette.surfaceContainerHigh.contrastText,
          },
        ])
      ),
    },
  };
}
