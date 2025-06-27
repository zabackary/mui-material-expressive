import { css, keyframes, type Theme } from "@mui/material";
import type { MuiComponents } from ".";

// This module contains styling for focus rings on buttons.
//
// CSS API:
//
// - *`--mui-button-base-focus-ring-offset`*
//   Controls the offset of the ring from the element, e.g. the gap.
//   Default: 4px
// - *`--mui-button-base-focus-ring-radius`*
//   Controls the corner radius of the ring.
//   Default: fully rounded
// - *`--mui-button-base-focus-ring-color`*
//   Controls the color of the ring.
//   Default: theme.palette.primary.main
// - *`--mui-button-base-focus-ring-inward`*
//   Controls whether the ring is inset (1) or outset (0).
//   Default: 0

const ACTIVE_WIDTH = "8px";
const DURATION = "600ms";
const INWARD_OFFSET = "0px";
const OUTWARD_OFFSET = "2px";
const DEFAULT_CORNER_RADIUS = "9999px"; // Full corner radius, i.e. circular
const WIDTH = "3px";
const EASING = "cubic-bezier(0.2, 0, 0, 1)"; // easing-emphasized from the tokens

export type ButtonBase = MuiComponents["MuiButtonBase"];

declare module "@mui/material/ButtonBase" {}

export default function buttonBase(theme: Theme): ButtonBase {
  return {
    styleOverrides: {
      root: {
        "&:focus-visible::after": {
          content: '""',
          position: "absolute",
          pointerEvents: "none",
          opacity: "var(--mui-button-base-focus-ring-enable, 1)",

          // Outset ring
          borderRadius: `calc(var(--mui-button-base-focus-ring-radius, ${DEFAULT_CORNER_RADIUS}) + var(--mui-button-base-focus-ring-offset, ${OUTWARD_OFFSET}) / 2)`,
          outlineOffset: "0",
          outlineWidth: `calc((1 - var(--mui-button-base-focus-ring-inward, 0)) * ${WIDTH})`,
          outlineColor: `var(--mui-button-base-focus-ring-color, ${theme.palette.primary.main})`,
          outlineStyle: "solid",
          inset: `calc(var(--mui-button-base-focus-ring-offset, ${OUTWARD_OFFSET}) * -1)`,

          animation: `${keyframes`
                from {
                  outline-width: 0;
                }
                to {
                  outline-width: ${ACTIVE_WIDTH};
                }
                `} calc(${DURATION} * 0.25) ${EASING} 0s, ${keyframes`
                from {
                  outline-width: ${ACTIVE_WIDTH};
                }
                `} calc(${DURATION} * 0.75) ${EASING} calc(${DURATION} * 0.25)`,

          css: css`
            @property --mui-button-base-focus-ring-radius {
              syntax: "<length>";
            }
          `,
          zIndex: 99999,
        },
        // Make the ripple lighter
        "& .MuiTouchRipple-root": {
          opacity: 0.4,
        },
        // Make the ripple faster to match the spec better
        "& .MuiTouchRipple-rippleVisible": {
          animationDuration: "180ms !important",
        },
        // Hide the default pulsating ripple
        "& .MuiTouchRipple-childPulsate": {
          display: "none",
        },
      },
    },
    defaultProps: {
      focusRipple: false,
    },
  };
}
