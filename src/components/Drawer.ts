import { alpha, type Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type Drawer = MuiComponents["MuiDrawer"];

declare module "@mui/material/Drawer" {}

// Navigation drawer spec tokens:
// https://m3.material.io/components/navigation-drawer/specs
// (values cross-checked against md.comp.navigation-drawer.* in material-web
// and Compose's NavigationDrawerItem)
const CONTAINER_WIDTH = 360;
const OUTER_PADDING = 12;
const ITEM_HEIGHT = 56;
const ITEM_PADDING_START = 16;
const ITEM_PADDING_END = 24;
const ICON_SIZE = 24;
const ICON_LABEL_GAP = 12;
const CORNER_LARGE = 16;

const stateLayer = (color: string, opacity: number) =>
  `linear-gradient(${alpha(color, opacity)}, ${alpha(color, opacity)})`;

export default function drawer(theme: Theme): Drawer {
  const { palette } = theme;
  const selected = "&.Mui-selected";

  return {
    styleOverrides: {
      paperAnchorLeft: {
        width: CONTAINER_WIDTH,
        maxWidth: "100%",
        borderTopRightRadius: CORNER_LARGE,
        borderBottomRightRadius: CORNER_LARGE,
      },
      paperAnchorRight: {
        width: CONTAINER_WIDTH,
        maxWidth: "100%",
        borderTopLeftRadius: CORNER_LARGE,
        borderBottomLeftRadius: CORNER_LARGE,
      },
      paperAnchorTop: {
        borderBottomRightRadius: CORNER_LARGE,
        borderBottomLeftRadius: CORNER_LARGE,
      },
      paperAnchorBottom: {
        borderTopRightRadius: CORNER_LARGE,
        borderTopLeftRadius: CORNER_LARGE,
      },
      paper: {
        border: "0px",
        // Elevation is shown with tonal color only; drawers have no shadow.
        boxShadow: "none",
        // Modal drawer container
        background: palette.surfaceContainerLow.main,
        color: palette.onSurface.main,

        "& .MuiList-root": {
          paddingLeft: OUTER_PADDING,
          paddingRight: OUTER_PADDING,
          background: "inherit",
        },

        // Section headline: title-small, on-surface-variant
        "& .MuiListSubheader-root": {
          background: "inherit",
          color: palette.onSurfaceVariant.main,
          fontSize: "0.875rem",
          lineHeight: "1.25rem",
          fontWeight: 500,
          letterSpacing: "0.00625rem",
          paddingTop: 18,
          paddingBottom: 18,
          paddingLeft: ITEM_PADDING_START,
          paddingRight: ITEM_PADDING_END,
        },

        "& .MuiListItemButton-root": {
          minHeight: ITEM_HEIGHT,
          paddingLeft: ITEM_PADDING_START,
          paddingRight: ITEM_PADDING_END,
          borderRadius: ITEM_HEIGHT / 2,
          color: palette.onSurfaceVariant.main,
          background: "transparent",

          "& .MuiListItemIcon-root": {
            color: "inherit",
            minWidth: ICON_SIZE + ICON_LABEL_GAP,
          },

          // Label: label-large. The active label uses the same weight; it
          // isn't bolded.
          "& .MuiListItemText-primary": {
            fontSize: "0.875rem",
            lineHeight: "1.25rem",
            fontWeight: 500,
            letterSpacing: "0.00625rem",
          },

          "&:hover": {
            color: palette.onSurface.main,
            background: stateLayer(palette.onSurface.main, 0.08),
          },
          "&.Mui-focusVisible": {
            color: palette.onSurface.main,
            background: stateLayer(palette.onSurface.main, 0.1),
          },

          // Active indicator
          [selected]: {
            color: palette.onSecondaryContainer.main,
            background: palette.secondaryContainer.main,
          },
          [`${selected}:hover`]: {
            color: palette.onSecondaryContainer.main,
            background: `${stateLayer(palette.onSecondaryContainer.main, 0.08)}, ${palette.secondaryContainer.main}`,
          },
          [`${selected}.Mui-focusVisible`]: {
            color: palette.onSecondaryContainer.main,
            background: `${stateLayer(palette.onSecondaryContainer.main, 0.1)}, ${palette.secondaryContainer.main}`,
          },
        },
      },
      // Standard (permanent/persistent) drawers sit flush with the layout:
      // surface color and square corners.
      docked: {
        "& > .MuiDrawer-paper": {
          background: palette.surface.main,
          color: palette.onSurface.main,
          borderRadius: 0,
        },
      },
    },
  };
}
