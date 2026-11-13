import {
  alpha,
  buttonClasses,
  type ButtonProps,
  type Theme,
} from "@mui/material";
import type { CSSObject } from "@mui/material/styles";
import type { MuiComponents } from ".";
import { elevation } from "../elevation";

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

// Tokens from https://m3.material.io/components/buttons/specs
type SizeName = "extraSmall" | "small" | "medium" | "large" | "extraLarge";
interface SizeSpec {
  height: number;
  padding: number;
  iconSize: number;
  iconLabelSpace: number;
  fontSize: number;
  lineHeight: number;
  fontWeight: number;
  pressedRadius: number;
  outlineWidth: number;
}
const SIZES: Record<SizeName, SizeSpec> = {
  // label-large
  extraSmall: {
    height: 32,
    padding: 12,
    iconSize: 20,
    iconLabelSpace: 4,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: 500,
    pressedRadius: 8,
    outlineWidth: 1,
  },
  // label-large
  small: {
    height: 40,
    padding: 16,
    iconSize: 20,
    iconLabelSpace: 8,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: 500,
    pressedRadius: 8,
    outlineWidth: 1,
  },
  // title-medium
  medium: {
    height: 56,
    padding: 24,
    iconSize: 24,
    iconLabelSpace: 8,
    fontSize: 16,
    lineHeight: 24,
    fontWeight: 500,
    pressedRadius: 12,
    outlineWidth: 1,
  },
  // headline-small
  large: {
    height: 96,
    padding: 48,
    iconSize: 32,
    iconLabelSpace: 12,
    fontSize: 24,
    lineHeight: 32,
    fontWeight: 400,
    pressedRadius: 16,
    outlineWidth: 2,
  },
  // headline-large
  extraLarge: {
    height: 136,
    padding: 64,
    iconSize: 40,
    iconLabelSpace: 16,
    fontSize: 32,
    lineHeight: 40,
    fontWeight: 400,
    pressedRadius: 16,
    outlineWidth: 3,
  },
};

// State layer opacities
const HOVER_OPACITY = 0.08;
const FOCUS_OPACITY = 0.1;
const PRESSED_OPACITY = 0.1;

/** A flat color overlay that sits on top of the container color. */
function stateLayer(color: string, opacity: number): string {
  const c = alpha(color, opacity);
  return `linear-gradient(${c}, ${c})`;
}

function stateLayers(color: string): CSSObject {
  return {
    "&:hover": {
      backgroundImage: stateLayer(color, HOVER_OPACITY),
    },
    "&.Mui-focusVisible": {
      backgroundImage: stateLayer(color, FOCUS_OPACITY),
    },
    "&:active": {
      backgroundImage: stateLayer(color, PRESSED_OPACITY),
    },
  };
}

function sizeStyle(spec: SizeSpec): CSSObject {
  const iconStyle = { fontSize: `${spec.iconSize}px` };
  return {
    height: `${spec.height}px`,
    minHeight: `${spec.height}px`,
    padding: `0 ${spec.padding}px`,
    fontSize: `${spec.fontSize}px`,
    lineHeight: `${spec.lineHeight}px`,
    fontWeight: spec.fontWeight,
    // Fully round; use an explicit value so the morph to the pressed shape
    // animates smoothly.
    borderRadius: `${spec.height / 2}px`,
    "--mui-button-base-focus-ring-radius": `${spec.height / 2}px`,
    "&:active": {
      borderRadius: `${spec.pressedRadius}px`,
      "--mui-button-base-focus-ring-radius": `${spec.pressedRadius}px`,
    },
    [`& .${buttonClasses.startIcon}`]: {
      marginLeft: 0,
      marginRight: `${spec.iconLabelSpace}px`,
    },
    [`& .${buttonClasses.endIcon}`]: {
      marginLeft: `${spec.iconLabelSpace}px`,
      marginRight: 0,
    },
    [`& .${buttonClasses.icon} > *:nth-of-type(1)`]: iconStyle,
    [`& .${buttonClasses.startIcon} > *:nth-of-type(1), & .${buttonClasses.endIcon} > *:nth-of-type(1)`]:
      iconStyle,
  };
}

export default function button(theme: Theme): Button {
  const { palette } = theme;

  const disabled: CSSObject = {
    backgroundColor: alpha(palette.onSurface.main, 0.12),
    backgroundImage: "none",
    color: alpha(palette.onSurface.main, 0.38),
    boxShadow: elevation(theme, 0),
  };

  // Shared by tonal buttons and the internal connected variant
  const tonal: CSSObject = {
    backgroundColor: palette.secondaryContainer.main,
    color: palette.onSecondaryContainer.main,
    boxShadow: elevation(theme, 0),
    ...stateLayers(palette.onSecondaryContainer.main),
    "&:hover": {
      backgroundColor: palette.secondaryContainer.main,
      backgroundImage: stateLayer(
        palette.onSecondaryContainer.main,
        HOVER_OPACITY
      ),
      boxShadow: elevation(theme, 1),
    },
    "&:active": {
      backgroundImage: stateLayer(
        palette.onSecondaryContainer.main,
        PRESSED_OPACITY
      ),
      boxShadow: elevation(theme, 0),
    },
    "&.Mui-disabled": disabled,
  };

  return {
    styleOverrides: {
      root: {
        transition: theme.transitions.create([
          "border-radius",
          "box-shadow",
          "background-color",
          "background-image",
          "border-color",
        ]),
        textTransform: "none",
        letterSpacing: 0,
        // Clear MUI's M2 shadows (e.g. on `contained` hover/active/focus).
        // Variants that use M3 elevation set it below, which takes precedence.
        boxShadow: "none",
        "&:hover, &:active, &.Mui-focusVisible": {
          boxShadow: "none",
        },
      },
    },
    variants: [
      ...(Object.keys(SIZES) as SizeName[]).map((size) => ({
        props: { size },
        style: sizeStyle(SIZES[size]),
      })),
      // Outlined buttons get a thicker outline at larger sizes; shrink the
      // padding so the content stays in the same place.
      ...(Object.keys(SIZES) as SizeName[]).map((size) => ({
        props: { size, variant: "outlined" as const },
        style: {
          borderWidth: `${SIZES[size].outlineWidth}px`,
          padding: `0 ${SIZES[size].padding - SIZES[size].outlineWidth}px`,
          "&:hover, &.Mui-disabled": {
            borderWidth: `${SIZES[size].outlineWidth}px`,
          },
        },
      })),
      {
        props: { variant: "text" },
        style: {
          color: palette.primary.main,
          ...stateLayers(palette.primary.main),
          "&:hover": {
            backgroundColor: "transparent",
            backgroundImage: stateLayer(palette.primary.main, HOVER_OPACITY),
          },
          "&.Mui-disabled": {
            ...disabled,
            backgroundColor: "transparent",
          },
        },
      },
      {
        props: { variant: "outlined" },
        style: {
          color: palette.onSurfaceVariant.main,
          borderStyle: "solid",
          borderColor: palette.outlineVariant.main,
          ...stateLayers(palette.onSurfaceVariant.main),
          "&:hover": {
            backgroundColor: "transparent",
            borderColor: palette.outlineVariant.main,
            backgroundImage: stateLayer(
              palette.onSurfaceVariant.main,
              HOVER_OPACITY
            ),
          },
          "&.Mui-disabled": {
            ...disabled,
            backgroundColor: "transparent",
            borderColor: alpha(palette.onSurface.main, 0.12),
          },
        },
      },
      {
        props: { variant: "elevated" },
        style: {
          backgroundColor: palette.surfaceContainerLow.main,
          color: palette.primary.main,
          boxShadow: elevation(theme, 1),
          ...stateLayers(palette.primary.main),
          "&:hover": {
            backgroundColor: palette.surfaceContainerLow.main,
            backgroundImage: stateLayer(palette.primary.main, HOVER_OPACITY),
            boxShadow: elevation(theme, 2),
          },
          "&:active": {
            backgroundImage: stateLayer(palette.primary.main, PRESSED_OPACITY),
            boxShadow: elevation(theme, 1),
          },
          "&.Mui-disabled": disabled,
        },
      },
      {
        props: { variant: "filled" },
        style: {
          backgroundColor: palette.primary.main,
          color: palette.onPrimary.main,
          boxShadow: elevation(theme, 0),
          ...stateLayers(palette.onPrimary.main),
          "&:hover": {
            backgroundColor: palette.primary.main,
            backgroundImage: stateLayer(palette.onPrimary.main, HOVER_OPACITY),
            boxShadow: elevation(theme, 1),
          },
          "&:active": {
            backgroundImage: stateLayer(
              palette.onPrimary.main,
              PRESSED_OPACITY
            ),
            boxShadow: elevation(theme, 0),
          },
          "&.Mui-disabled": disabled,
        },
      },
      {
        props: { variant: "tonal" },
        style: tonal,
      },
      // Internal variant for ButtonGroup
      {
        // Not a public variant, so it isn't in ButtonPropsVariantOverrides
        props: { variant: "connected" as string as ButtonProps["variant"] },
        style: tonal,
      },
    ],
    defaultProps: {
      // M3's default button size is small (40dp).
      size: "small",
      // Already shown from outline in ButtonBase.
      focusRipple: false,
    },
  };
}
