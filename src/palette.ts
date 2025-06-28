import type {
  PaletteColor,
  PaletteColorOptions,
  TypeBackground,
} from "@mui/material";

declare module "@mui/material/styles" {
  interface M3Palette {
    primary: PaletteColor;
    onPrimary: PaletteColor;
    primaryContainer: PaletteColor;
    onPrimaryContainer: PaletteColor;
    inversePrimary: PaletteColor;

    secondary: PaletteColor;
    onSecondary: PaletteColor;
    secondaryContainer: PaletteColor;
    onSecondaryContainer: PaletteColor;

    tertiary: PaletteColor;
    onTertiary: PaletteColor;
    tertiaryContainer: PaletteColor;
    onTertiaryContainer: PaletteColor;

    surface: PaletteColor;
    surfaceDim: PaletteColor;
    surfaceBright: PaletteColor;

    surfaceContainerLowest: PaletteColor;
    surfaceContainerLow: PaletteColor;
    surfaceContainer: PaletteColor;
    surfaceContainerHigh: PaletteColor;
    surfaceContainerHighest: PaletteColor;

    surfaceVariant: PaletteColor;

    onSurface: PaletteColor;
    onSurfaceVariant: PaletteColor;
    inverseSurface: PaletteColor;
    inverseOnSurface: PaletteColor;

    background: TypeBackground;
    onBackground: TypeBackground;

    error: PaletteColor;
    onError: PaletteColor;
    errorContainer: PaletteColor;
    onErrorContainer: PaletteColor;

    outline: PaletteColor;
    outlineVariant: PaletteColor;

    shadow: PaletteColor;
    surfaceTint: PaletteColor;
    scrim: PaletteColor;
  }

  interface M3PaletteOptions
    extends Record<keyof M3Palette, PaletteColorOptions> {
    mode: string;
  }

  interface Palette extends M3Palette {}

  interface PaletteOptions extends M3PaletteOptions {}
}

export {};
