import { alpha, keyframes, type Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type BottomNavigationAction = MuiComponents["MuiBottomNavigationAction"];

declare module "@mui/material/BottomNavigationAction" {}

export default function bottomNavigationAction(
  theme: Theme
): BottomNavigationAction {
  return {
    styleOverrides: {
      root: {
        "--mui-button-base-focus-ring-offset": "-4px",
        paddingTop: "38px",
        paddingBottom: "42px",
        marginLeft: "8px",
        marginRight: "8px",
        overflow: "hidden",
        "& :first-child": {
          minHeight: "32px",
          height: "32px",
          width: "64px",
          borderRadius: "16px",
          marginBottom: "4px",
          color: theme.palette.onSurfaceVariant.main,
          padding: "4px",
          transition: theme.transitions.create([
            "transform",
            "background-color",
            "font-variation-settings",
          ]),
          boxShadow: `0px 0px 0px 1000px ${theme.palette.surfaceContainer.main}`,
          zIndex: 9,
        },
        "&:before": {
          content: '""',
          position: "absolute",
          width: "100%",
          height: "32px",
          top: "14px",
          backgroundColor: "transparent",
          zIndex: 0,
          // transform: "translate(-50%, -50%)",
          transition: theme.transitions.create([
            "background-color",
            "transform",
          ]),
        },
        "&.Mui-selected": {
          "& :first-child": {
            color: theme.palette.onSecondaryContainer.main,
            // width: "64px",
          },
          "&:before": {
            backgroundColor: theme.palette.secondaryContainer.main,
            animation: `${keyframes`
              from {
                clip-path: inset(0 calc(50% - 16px) 0 calc(50% - 16px) round 16px);
              }
              to {
                clip-path: inset(0 calc(50% - 32px) 0 calc(50% - 32px) round 16px);
              }
              `} ${theme.transitions.duration.standard}ms ${
              theme.transitions.easing.easeInOut
            }`,
          },
        },
        "&:not(.Mui-selected):before": {
          animation: `${keyframes`
              from {
                clip-path: inset(0 calc(50% - 32px) 0 calc(50% - 32px) round 16px);
              }
              to {
                clip-path: inset(0 calc(50% - 16px) 0 calc(50% - 16px) round 16px);
              }
              `} ${theme.transitions.duration.standard}ms ${
            theme.transitions.easing.easeInOut
          }`,
        },
        "&:hover": {
          "&:before": {
            backgroundColor: alpha(theme.palette.onSurfaceVariant.main, 0.08),
          },
          "&.Mui-selected": {
            "&:before": {
              backgroundColor: alpha(
                theme.palette.secondaryContainer.main,
                0.8
              ),
            },
          },
        },
        "& .MuiTouchRipple-rippleVisible": {
          animationDuration: "700ms !important",
        },
        "& .MuiTouchRipple-root": {
          opacity: "0.6 !important",
        },
      },
      label: {
        lineHeight: "12px",
        letterSpacing: "0.5px",
        fontSize: "12px",
        fontWeight: "500",
        color: theme.palette.onSurfaceVariant.main,
        zIndex: 9,
        "&.Mui-selected": {
          color: theme.palette.onSurface.main,
          fontSize: "12px",
        },
      },
      iconOnly: {
        "& :first-child, &:before": {
          transform: "translateY(8px)",
        },
      },
    },
  };
}
