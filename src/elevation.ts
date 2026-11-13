import { alpha, type Theme } from "@mui/material";

export type ElevationLevel = 0 | 1 | 2 | 3 | 4 | 5;

// M3 elevation levels are drawn with two shadows: a tight "key" shadow at 30%
// and a wider "ambient" shadow at 15%, both tinted with the `shadow` color
// role. MUI's built-in `theme.shadows` are Material 2 shadows and don't match.
const LEVELS: Record<
  Exclude<ElevationLevel, 0>,
  [key: [y: number, blur: number], ambient: [y: number, blur: number, spread: number]]
> = {
  1: [[1, 2], [1, 3, 1]],
  2: [[1, 2], [2, 6, 2]],
  3: [[1, 3], [4, 8, 3]],
  4: [[2, 3], [6, 10, 4]],
  5: [[4, 4], [8, 12, 6]],
};

export function elevation(theme: Theme, level: ElevationLevel): string {
  if (level === 0) return "none";
  const shadow = theme.palette.shadow.main;
  const [[keyY, keyBlur], [ambY, ambBlur, ambSpread]] = LEVELS[level];
  return [
    `0px ${keyY}px ${keyBlur}px 0px ${alpha(shadow, 0.3)}`,
    `0px ${ambY}px ${ambBlur}px ${ambSpread}px ${alpha(shadow, 0.15)}`,
  ].join(", ");
}
