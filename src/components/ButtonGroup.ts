import { buttonGroupClasses, type Theme } from "@mui/material";
import type { MuiComponents } from ".";

// Due to the difficulties implementing standard button groups in CSS only,
// they are only available in the full width variant.

export type ButtonGroup = MuiComponents["MuiButtonGroup"];

declare module "@mui/material/ButtonGroup" {
  interface ButtonGroupPropsVariantOverrides {
    elevated: true;
    filled: true;
    tonal: true;
    connected: true;
  }
  interface ButtonGroupPropsColorOverrides {
    tertiary: true;
    surface: true;
  }
  interface ButtonGroupPropsSizeOverrides {
    extraSmall: true;
    small: true;
    medium: true;
    large: true;
    extraLarge: true;
  }
}

export default function buttonGroup(theme: Theme): ButtonGroup {
  return {
    styleOverrides: {},
    variants: [
      {
        props: {
          variant: "connected",
        },
        style: {
          gap: "2px",
        },
      },
      {
        props: {
          variant: "connected",
          size: "extraSmall",
        },
        style: {
          [`& .${buttonGroupClasses.firstButton}, & .${buttonGroupClasses.middleButton}`]:
            {
              borderTopRightRadius: "4px",
              borderBottomRightRadius: "4px",
            },
          [`& .${buttonGroupClasses.lastButton}, & .${buttonGroupClasses.middleButton}`]:
            {
              borderTopLeftRadius: "4px",
              borderBottomLeftRadius: "4px",
            },
        },
      },
      {
        props: {
          variant: "connected",
          size: "small",
        },
        style: {
          // borderRadius: "8px",
          [`& .${buttonGroupClasses.firstButton}, & .${buttonGroupClasses.middleButton}`]:
            {
              borderTopRightRadius: "8px",
              borderBottomRightRadius: "8px",
            },
          [`& .${buttonGroupClasses.lastButton}, & .${buttonGroupClasses.middleButton}`]:
            {
              borderTopLeftRadius: "8px",
              borderBottomLeftRadius: "8px",
            },
        },
      },
      {
        props: {
          variant: "connected",
          size: "medium",
        },
        style: {
          // borderRadius: "8px",
          [`& .${buttonGroupClasses.firstButton}, & .${buttonGroupClasses.middleButton}`]:
            {
              borderTopRightRadius: "8px",
              borderBottomRightRadius: "8px",
            },
          [`& .${buttonGroupClasses.lastButton}, & .${buttonGroupClasses.middleButton}`]:
            {
              borderTopLeftRadius: "8px",
              borderBottomLeftRadius: "8px",
            },
        },
      },
      {
        props: {
          variant: "connected",
          size: "large",
        },
        style: {
          // borderRadius: "16px",
          [`& .${buttonGroupClasses.firstButton}, & .${buttonGroupClasses.middleButton}`]:
            {
              borderTopRightRadius: "16px",
              borderBottomRightRadius: "16px",
            },
          [`& .${buttonGroupClasses.lastButton}, & .${buttonGroupClasses.middleButton}`]:
            {
              borderTopLeftRadius: "16px",
              borderBottomLeftRadius: "16px",
            },
        },
      },
      {
        props: {
          variant: "connected",
          size: "extraLarge",
        },
        style: {
          // borderRadius: "20px",
          [`& .${buttonGroupClasses.firstButton}, & .${buttonGroupClasses.middleButton}`]:
            {
              borderTopRightRadius: "20px",
              borderBottomRightRadius: "20px",
            },
          [`& .${buttonGroupClasses.lastButton}, & .${buttonGroupClasses.middleButton}`]:
            {
              borderTopLeftRadius: "20px",
              borderBottomLeftRadius: "20px",
            },
        },
      },
    ],
    defaultProps: {
      // Match MuiButton; otherwise the group passes MUI's default "medium"
      // down to its buttons.
      size: "small",
    },
  };
}
