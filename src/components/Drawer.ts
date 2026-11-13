import type { Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type Drawer = MuiComponents["MuiDrawer"];

declare module "@mui/material/Drawer" {}

export default function drawer(theme: Theme): Drawer {
  return {
    styleOverrides: {
      root: {
        "& .MuiListItemButton-root": {
          borderRadius: 50,
        },
      },
      paperAnchorLeft: {
        borderTopRightRadius: 16,
        borderBottomRightRadius: 16,
      },
      paperAnchorRight: {
        borderTopLeftRadius: 16,
        borderBottomLeftRadius: 16,
      },
      paperAnchorTop: {
        borderBottomRightRadius: 16,
        borderBottomLeftRadius: 16,
      },
      paperAnchorBottom: {
        borderTopRightRadius: 16,
        borderTopLeftRadius: 16,
      },
      paper: {
        border: "0px",
        boxShadow: "none",
        background: theme.palette.surfaceContainerHigh.main,
        color: theme.palette.surface.contrastText,
      },
      docked: {
        "& .MuiPaper-root": {
          background: theme.palette.surface.main,
          color: theme.palette.onSurface.main,
        },
      },
    },
  };
}
