import type { Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type ToggleButton = MuiComponents["MuiToggleButton"];

declare module "@mui/material/ToggleButton" {}

export default function toggleButton(theme: Theme): ToggleButton {
  return {
    styleOverrides: {
      root: {
        borderRadius: "40px",
        textTransform: "none",
        borderColor: theme.palette.outline.main,
        color: theme.palette.onSurface.main,
        paddingX: "12px",
        "&.MuiToggleButtonGroup-grouped:not(:first-of-type)": {
          marginLeft: 0,
          borderLeft: 0,
        },
        "&::before": {
          content: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="24" width="24" viewBox="0 0 24 24"><path fill="${encodeURIComponent(
            theme.palette.onSecondaryContainer.main
          )}" d="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z"/></svg>')`,
          width: "0px",
          marginRight: "0px",
          transform: "scale(0) translate(-12px, 3px)",
          transition: theme.transitions.create([
            "width",
            "transform",
            "margin-right",
          ]),
        },
        "&.Mui-selected": {
          backgroundColor: theme.palette.secondaryContainer.main,
          color: theme.palette.secondaryContainer.contrastText,
          "&::before": {
            width: "24px",
            marginRight: "12px",
            transform: "scale(1) translate(0px, 3px)",
          },
        },
      },
    },
  };
}
