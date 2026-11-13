import {
  Box,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  type DrawerProps,
} from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { FavoriteIcon, InboxIcon, SendIcon, SettingsIcon } from "./helpers";

const destinations = [
  { label: "Inbox", icon: <InboxIcon /> },
  { label: "Sent", icon: <SendIcon /> },
  { label: "Favorites", icon: <FavoriteIcon /> },
  { label: "Settings", icon: <SettingsIcon /> },
];

function NavigationList() {
  const [selected, setSelected] = useState(0);
  return (
    <List sx={{ width: 280, px: 1.5 }}>
      {destinations.map(({ label, icon }, index) => (
        <ListItem key={label} disablePadding>
          <ListItemButton
            selected={selected === index}
            onClick={() => setSelected(index)}
          >
            <ListItemIcon>{icon}</ListItemIcon>
            <ListItemText primary={label} />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  );
}

function ModalDrawerDemo({ open: initialOpen, ...props }: DrawerProps) {
  const [open, setOpen] = useState(initialOpen);
  return (
    <>
      <Button variant="tonal" onClick={() => setOpen(true)}>
        Open drawer
      </Button>
      <Drawer {...props} open={open} onClose={() => setOpen(false)}>
        <NavigationList />
      </Drawer>
    </>
  );
}

const meta = {
  component: Drawer,
  args: {
    anchor: "left",
    open: false,
  },
  argTypes: {
    anchor: {
      control: "select",
      options: ["left", "right", "top", "bottom"],
    },
    variant: { control: false },
  },
} satisfies Meta<typeof Drawer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Modal = {
  // Remount when `open` changes so the control toggles the drawer.
  render: (args) => <ModalDrawerDemo key={String(args.open)} {...args} />,
} satisfies Story;

export const Permanent = {
  render: (args) => (
    <Box sx={{ display: "flex", height: 320, position: "relative" }}>
      <Drawer
        {...args}
        variant="permanent"
        slotProps={{ paper: { sx: { position: "relative" } } }}
      >
        <NavigationList />
      </Drawer>
      <Box sx={{ p: 2 }}>Page content</Box>
    </Box>
  ),
  parameters: { controls: { exclude: ["open", "anchor"] } },
} satisfies Story;
