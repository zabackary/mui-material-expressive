import {
  Box,
  Button,
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  ListSubheader,
  type DrawerProps,
} from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Fragment, useState } from "react";
import { FavoriteIcon, InboxIcon, SendIcon, SettingsIcon } from "./helpers";

const sections = [
  {
    headline: "Mail",
    destinations: [
      { label: "Inbox", icon: <InboxIcon /> },
      { label: "Sent", icon: <SendIcon /> },
      { label: "Favorites", icon: <FavoriteIcon /> },
    ],
  },
  {
    headline: "Other",
    destinations: [{ label: "Settings", icon: <SettingsIcon /> }],
  },
];

// The theme supplies the drawer width, padding, item height, headline and
// label typography, and active-indicator styles from the M3 spec.
function NavigationList() {
  const [selected, setSelected] = useState("Inbox");
  return sections.map(({ headline, destinations }, sectionIndex) => (
    <Fragment key={headline}>
      {sectionIndex > 0 && <Divider sx={{ mx: 3.5 }} />}
      <List subheader={<ListSubheader>{headline}</ListSubheader>}>
        {destinations.map(({ label, icon }) => (
          <ListItem key={label} disablePadding>
            <ListItemButton
              selected={selected === label}
              onClick={() => setSelected(label)}
            >
              <ListItemIcon>{icon}</ListItemIcon>
              <ListItemText primary={label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Fragment>
  ));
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
