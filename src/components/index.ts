import type { Components } from "@mui/material";
import type { BaseTheme, Theme } from "@mui/material/styles/createThemeNoVars";
import accordion from "./Accordion";
import accordionSummary from "./AccordionSummary";
import alert from "./Alert";
import appBar from "./AppBar";
import bottomNavigation from "./BottomNavigation";
import bottomNavigationAction from "./BottomNavigationAction";
import button from "./Button";
import buttonBase from "./ButtonBase";
import buttonGroup from "./ButtonGroup";
import card from "./Card";
import chip from "./Chip";
import cssBaseline from "./CssBaseline";
import dialog from "./Dialog";
import divider from "./Divider";
import drawer from "./Drawer";
import fab from "./Fab";
import iconButton from "./IconButton";
import listItem from "./ListItem";
import listItemButton from "./ListItemButton";
import listItemIcon from "./ListItemIcon";
import menuItem from "./MenuItem";
import paper from "./Paper";
import skeleton from "./Skeleton";
import snackbarContent from "./SnackbarContent";
import switchComponent from "./Switch";
import tab from "./Tab";
import tabs from "./Tabs";
import toggleButton from "./ToggleButton";
import tooltip from "./Tooltip";

export type MuiComponents = Components<BaseTheme>;

export default function themedComponents(theme: Theme): MuiComponents {
  return {
    MuiAccordion: accordion(theme),
    MuiAccordionSummary: accordionSummary(theme),
    MuiAlert: alert(theme),
    MuiAppBar: appBar(theme),
    MuiBottomNavigation: bottomNavigation(theme),
    MuiBottomNavigationAction: bottomNavigationAction(theme),
    MuiButton: button(theme),
    MuiButtonBase: buttonBase(theme),
    MuiButtonGroup: buttonGroup(theme),
    MuiCard: card(theme),
    MuiChip: chip(theme),
    MuiCssBaseline: cssBaseline(theme),
    MuiDialog: dialog(theme),
    MuiDivider: divider(theme),
    MuiDrawer: drawer(theme),
    MuiFab: fab(theme),
    MuiIconButton: iconButton(theme),
    MuiListItem: listItem(theme),
    MuiListItemButton: listItemButton(theme),
    MuiListItemIcon: listItemIcon(theme),
    MuiMenuItem: menuItem(theme),
    MuiPaper: paper(theme),
    MuiSkeleton: skeleton(theme),
    MuiSnackbarContent: snackbarContent(theme),
    MuiSwitch: switchComponent(theme),
    MuiTab: tab(theme),
    MuiTabs: tabs(theme),
    MuiToggleButton: toggleButton(theme),
    MuiTooltip: tooltip(theme),
  };
}

// Export types from each component
export {} from "./Accordion";
export {} from "./AccordionSummary";
export {} from "./Alert";
export {} from "./AppBar";
export {} from "./BottomNavigation";
export {} from "./BottomNavigationAction";
export {} from "./Button";
export {} from "./ButtonBase";
export {} from "./ButtonGroup";
export {} from "./Card";
export {} from "./Chip";
export {} from "./CssBaseline";
export {} from "./Dialog";
export {} from "./Divider";
export {} from "./Drawer";
export {} from "./Fab";
export {} from "./IconButton";
export {} from "./ListItem";
export {} from "./ListItemButton";
export {} from "./ListItemIcon";
export {} from "./MenuItem";
export {} from "./Paper";
export {} from "./Skeleton";
export {} from "./SnackbarContent";
export {} from "./Switch";
export {} from "./Tab";
export {} from "./Tabs";
export {} from "./ToggleButton";
export {} from "./Tooltip";
