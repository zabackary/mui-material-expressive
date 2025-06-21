import type { Theme } from "@mui/material";
import type { MuiComponents } from ".";

export type Skeleton = MuiComponents["MuiSkeleton"];

export default function skeleton(theme: Theme): Skeleton {
  return {
    defaultProps: {
      animation: "wave",
    },
  };
}
