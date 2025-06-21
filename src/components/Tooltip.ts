import type { Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type Tooltip = MuiComponents["MuiTooltip"];

export default function tooltip(theme: Theme): Tooltip {
  return {
    styleOverrides: {
      tooltip: {
        background: theme.palette.inverseSurface.main,
        color: theme.palette.inverseOnSurface.main,
      },
    },
    defaultProps: {
      enterNextDelay: 500,
      leaveDelay: 200,
    },
  };
}
