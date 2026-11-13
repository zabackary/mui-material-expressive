// Shared helpers for stories.
//
// Pulls in the library's MUI module augmentations (custom variants, colors and
// sizes such as `variant="tonal"` or `size="extraLarge"`) so they type-check in
// stories.
import type {} from "../src/components";

import { SvgIcon, type SvgIconProps } from "@mui/material";

// Small set of Material Symbols icons, inlined so the stories don't need a
// dependency on @mui/icons-material.
function createIcon(path: string, displayName: string) {
  const Icon = (props: SvgIconProps) => (
    <SvgIcon {...props}>
      <path d={path} />
    </SvgIcon>
  );
  Icon.displayName = displayName;
  return Icon;
}

export const MenuIcon = createIcon(
  "M3 18h18v-2H3zm0-5h18v-2H3zm0-7v2h18V6z",
  "MenuIcon"
);
export const HomeIcon = createIcon(
  "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z",
  "HomeIcon"
);
export const FavoriteIcon = createIcon(
  "m12 21.35-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z",
  "FavoriteIcon"
);
export const HistoryIcon = createIcon(
  "M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.95 8.95 0 0 0 13 21a9 9 0 0 0 0-18m-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8z",
  "HistoryIcon"
);
export const PlaceIcon = createIcon(
  "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7m0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5",
  "PlaceIcon"
);
export const AddIcon = createIcon(
  "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z",
  "AddIcon"
);
export const EditIcon = createIcon(
  "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75z",
  "EditIcon"
);
export const SearchIcon = createIcon(
  "M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14",
  "SearchIcon"
);
export const SettingsIcon = createIcon(
  "M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.48.48 0 0 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6",
  "SettingsIcon"
);
export const InboxIcon = createIcon(
  "M19 3H4.99c-1.11 0-1.98.89-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5a2 2 0 0 0-2-2m0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19z",
  "InboxIcon"
);
export const SendIcon = createIcon(
  "M2.01 21 23 12 2.01 3 2 10l15 2-15 2z",
  "SendIcon"
);
export const DeleteIcon = createIcon(
  "M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z",
  "DeleteIcon"
);
export const CloseIcon = createIcon(
  "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
  "CloseIcon"
);
export const ExpandMoreIcon = createIcon(
  "M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z",
  "ExpandMoreIcon"
);
export const ArrowDropDownIcon = createIcon(
  "m7 10 5 5 5-5z",
  "ArrowDropDownIcon"
);
export const FormatBoldIcon = createIcon(
  "M15.6 10.79c.97-.67 1.65-1.77 1.65-2.79 0-2.26-1.75-4-4-4H7v14h7.04c2.09 0 3.71-1.7 3.71-3.79 0-1.52-.86-2.82-2.15-3.42M10 6.5h3c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-3zm3.5 9H10v-3h3.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5",
  "FormatBoldIcon"
);
export const FormatItalicIcon = createIcon(
  "M10 4v3h2.21l-3.42 8H6v3h8v-3h-2.21l3.42-8H18V4z",
  "FormatItalicIcon"
);
export const FormatUnderlinedIcon = createIcon(
  "M12 17c3.31 0 6-2.69 6-6V3h-2.5v8c0 1.93-1.57 3.5-3.5 3.5S8.5 12.93 8.5 11V3H6v8c0 3.31 2.69 6 6 6m-7 2v2h14v-2z",
  "FormatUnderlinedIcon"
);
