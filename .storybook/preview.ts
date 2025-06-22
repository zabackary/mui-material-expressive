import { CssBaseline, ThemeProvider } from "@mui/material";
import { withThemeFromJSXProvider } from "@storybook/addon-themes";
import type { Preview } from "@storybook/react-vite";
import { createM3Theme } from "../src/index";
import { ThemeMode } from "../src/M3Theme";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
  decorators: [
    withThemeFromJSXProvider({
      themes: {
        light: createM3Theme({
          baseColorHex: "#ff0000",
          themeMode: ThemeMode.LIGHT,
        }),
        dark: createM3Theme({
          baseColorHex: "#ff0000",
          themeMode: ThemeMode.DARK,
        }),
      },
      defaultTheme: "light",
      Provider: ThemeProvider,
      GlobalStyles: CssBaseline,
    }),
  ],
};

export default preview;
