import { alpha, keyframes, type Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type BottomNavigationAction = MuiComponents["MuiBottomNavigationAction"];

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
          top: "50%",
          left: "50%",
          width: "64px",
          height: "100%",
          backgroundColor: "transparent",
          zIndex: 0,
          transform: "translate(-50%, -50%)",
          transition: theme.transitions.create(["background-color", "width"]),
        },
        "&.Mui-selected": {
          "& :first-child": {
            color: theme.palette.onSecondaryContainer.main,
            width: "64px",
            animation: `${keyframes`
              from {
                width: 36px;
              }
              to {
                width: 64px;
              }
              `} ${theme.transitions.duration.standard}ms ${
              theme.transitions.easing.easeInOut
            }`,
          },
          "&:before": {
            backgroundColor: theme.palette.secondaryContainer.main,
          },
        },
        "&:not(.Mui-selected):not(:active) :first-child": {
          animation: `${keyframes`
              from {
                width: 64px;
              }
              to {
                width: 36px;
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
        "& :first-child": {
          transform: "translateY(8px)",
        },
      },
    },
  };
}
