import type { Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type AccordionSummary = MuiComponents["MuiAccordionSummary"];

declare module "@mui/material/AccordionSummary" {}

export default function accordionSummary(theme: Theme): AccordionSummary {
  return {
    styleOverrides: {
      root: {
        borderRadius: 32,
        "--mui-button-base-focus-ring-radius": "32px",
        transition: theme.transitions.create("border-radius"),
        "&.Mui-expanded": {
          borderRadius: 16,
          "--mui-button-base-focus-ring-radius": "16px",
        },
      },
    },
  };
}
