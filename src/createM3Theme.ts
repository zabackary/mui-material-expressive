import { createTheme, responsiveFontSizes, type Theme } from "@mui/material";
import { ThemeMode, type M3ThemeFonts } from "./M3Theme";
import themedComponents from "./components";
import themeOptions from "./themeOptions";
import {
  generateTokensFromImage,
  generateTokensFromSourceColor,
  type ColorTokensGenerationOptions,
  type ImageTokensGenerationOptions,
  type TokensGenerationOptions,
} from "./tokensGenerator";

/**
 * Create a Material 3 Expressive theme ready to pass to MUI with component
 * stylings and theme colors.
 *
 * You may want to set the document meta[name="theme-color"] to the surface
 * color as well as take advantage of CSS color-scheme.
 *
 * @param tokenGenerationOptions The token generation options, which are used to configure and style the theme.
 * @param fonts The fonts used in the theme, which default to Roboto.
 * @returns A new theme ready to pass to MUI's `ThemeProvider`. If you are
 * generating an image-based theme, this is a `Promise` and must be `await`ed.
 */
export default function createM3Theme(
  tokenGenerationOptions: ColorTokensGenerationOptions,
  fonts?: M3ThemeFonts
): Theme;
export default function createM3Theme(
  tokenGenerationOptions: ImageTokensGenerationOptions,
  fonts?: M3ThemeFonts
): Promise<Theme>;
export default function createM3Theme(
  tokenGenerationOptions: TokensGenerationOptions,
  fonts: M3ThemeFonts = {
    body: [
      '"Roboto Flex"',
      "Roboto",
      "Arial",
      '"Noto Color Emoji"',
      "sans-serif",
    ].join(","),
    heading: [
      '"Roboto Flex"',
      "Roboto",
      "Arial",
      '"Noto Color Emoji"',
      "sans-serif",
    ].join(","),
  }
): Theme | Promise<Theme> {
  const themeMode = tokenGenerationOptions.themeMode ?? ThemeMode.LIGHT;
  if ("baseImage" in tokenGenerationOptions) {
    return generateTokensFromImage(tokenGenerationOptions).then((tokens) => {
      let theme = createTheme(themeOptions(themeMode, tokens, fonts));
      theme.components = themedComponents(theme);
      theme = responsiveFontSizes(theme);
      return theme;
    });
  } else {
    let theme = createTheme(
      themeOptions(
        themeMode,
        generateTokensFromSourceColor(tokenGenerationOptions),
        fonts
      )
    );
    theme.components = themedComponents(theme);
    theme = responsiveFontSizes(theme);
    return theme;
  }
}
