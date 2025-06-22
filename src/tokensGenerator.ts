import {
  argbFromHex,
  DynamicScheme,
  themeFromImage,
  themeFromSourceColor,
  type Theme,
} from "@material/material-color-utilities";
import { ThemeMode, type M3ColorTokens } from "./M3Theme";
import getTokensFromDynamicScheme from "./getTokensFromDynamicScheme";

/**
 * Reproduced from  https://github.com/material-foundation/material-color-utilities/blob/main/typescript/scheme/variant.ts
 * Keep up to date.
 *
 * Set of themes supported by Dynamic Color.
 * Instantiate the corresponding subclass, ex. SchemeTonalSpot, to create
 * colors corresponding to the theme.
 */
export enum Variant {
  MONOCHROME,
  NEUTRAL,
  TONAL_SPOT,
  VIBRANT,
  EXPRESSIVE,
  FIDELITY,
  CONTENT,
  RAINBOW,
  FRUIT_SALAD,
}

/**
 * Generate tokens from a theme scheme.
 *
 * @param theme The Material color theme to generate tokens for
 * @param themeMode The mode of the theme; i.e. dark/light. Defaults to LIGHT
 * @param variant Which variant to use; defaults to Variant.VIBRANT
 * @param contrastLevel The contrast level in the interval [-1.0, 1.0] where -1.0 is minimum contrast, 0.0 is normal, and 1.0 is high contrast.
 * @returns The tokens generated from the scheme.
 */
function tokensFromTheme(
  theme: Theme,
  themeMode: ThemeMode = ThemeMode.LIGHT,
  variant: Variant = Variant.VIBRANT,
  contrastLevel: number = 0.0
): M3ColorTokens {
  const dynamicScheme = new DynamicScheme({
    sourceColorArgb: theme.source,
    variant,
    contrastLevel,
    isDark: themeMode === ThemeMode.DARK,
    primaryPalette: theme.palettes.primary,
    neutralPalette: theme.palettes.neutral,
    neutralVariantPalette: theme.palettes.neutralVariant,
    secondaryPalette: theme.palettes.secondary,
    tertiaryPalette: theme.palettes.tertiary,
  });
  return getTokensFromDynamicScheme(dynamicScheme);
}

interface BaseTokensGenerationOptions {
  themeMode?: ThemeMode;
  variant?: Variant;
  contrastLevel?: number;
}

export interface ColorTokensGenerationOptions
  extends BaseTokensGenerationOptions {
  baseColorHex: string;
}

export interface ImageTokensGenerationOptions
  extends BaseTokensGenerationOptions {
  baseImage: HTMLImageElement;
}

export type TokensGenerationOptions =
  | ColorTokensGenerationOptions
  | ImageTokensGenerationOptions;

export function generateTokensFromSourceColor(
  generationOptions: ColorTokensGenerationOptions
) {
  return tokensFromTheme(
    themeFromSourceColor(argbFromHex(generationOptions.baseColorHex)),
    generationOptions.themeMode,
    generationOptions.variant,
    generationOptions.contrastLevel
  );
}

export async function generateTokensFromImage(
  generationOptions: ImageTokensGenerationOptions
) {
  return tokensFromTheme(
    await themeFromImage(generationOptions.baseImage),
    generationOptions.themeMode,
    generationOptions.variant,
    generationOptions.contrastLevel
  );
}

export default async function generateTokens(
  generationOptions: TokensGenerationOptions
) {
  if ("baseColorHex" in generationOptions) {
    return generateTokensFromSourceColor(generationOptions);
  }
  return generateTokensFromImage(generationOptions);
}
