import { createTheme, responsiveFontSizes } from "@mui/material";
import themedComponents from "./components";
import themeOptions from "./themeOptions";
import { generateTokensFromSourceColor } from "./tokensGenerator";

export const lightTestTheme = (() => {
  let newM3Theme = createTheme(
    themeOptions("light", generateTokensFromSourceColor("#ff0000", "light"), {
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
    })
  );
  newM3Theme.components = themedComponents(newM3Theme);
  newM3Theme = responsiveFontSizes(newM3Theme);
  return newM3Theme;
})();

export const darkTestTheme = (() => {
  let newM3Theme = createTheme(
    themeOptions("dark", generateTokensFromSourceColor("#ff0000", "dark"), {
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
    })
  );
  newM3Theme.components = themedComponents(newM3Theme);
  newM3Theme = responsiveFontSizes(newM3Theme);
  return newM3Theme;
})();
