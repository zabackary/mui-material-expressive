declare module "@mui/material/Fab" {
  interface FabPropsVariantOverrides {
    circular: false;
    standard: true;
  }
  interface FabPropsColorOverrides {
    primary: true;
    secondary: true;
    tertiary: true;
    surface: true;
    surfaceLowered: true;
  }
}

export {};
