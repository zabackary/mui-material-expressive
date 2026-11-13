import {
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  ListSubheader,
  Paper,
} from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import {
  DeleteIcon,
  FavoriteIcon,
  InboxIcon,
  SendIcon,
  SettingsIcon,
} from "./helpers";

const items = [
  { label: "Inbox", secondary: "24 unread", icon: <InboxIcon /> },
  { label: "Sent", secondary: "Last sent yesterday", icon: <SendIcon /> },
  { label: "Favorites", secondary: "3 items", icon: <FavoriteIcon /> },
  { label: "Trash", secondary: "Empty", icon: <DeleteIcon /> },
];

function SelectableList({ dense }: { dense?: boolean }) {
  const [selected, setSelected] = useState(0);
  return (
    <List dense={dense}>
      {items.map(({ label, secondary, icon }, index) => (
        <ListItem key={label} disablePadding>
          <ListItemButton
            selected={selected === index}
            onClick={() => setSelected(index)}
          >
            <ListItemIcon>{icon}</ListItemIcon>
            <ListItemText primary={label} secondary={secondary} />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  );
}

const meta = {
  component: List,
  subcomponents: { ListItem, ListItemButton, ListItemIcon, ListItemText },
  args: {
    dense: false,
    disablePadding: false,
  },
  decorators: [
    (Story) => (
      <Paper variant="outlined" sx={{ maxWidth: 360, borderRadius: "16px" }}>
        <Story />
      </Paper>
    ),
  ],
} satisfies Meta<typeof List>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Selectable = {
  render: (args) => <SelectableList dense={args.dense} />,
} satisfies Story;

export const Static = {
  render: (args) => (
    <List
      {...args}
      subheader={
        <ListSubheader sx={{ bgcolor: "transparent" }}>Settings</ListSubheader>
      }
    >
      <ListItem>
        <ListItemIcon>
          <SettingsIcon />
        </ListItemIcon>
        <ListItemText primary="General" secondary="Language, region" />
      </ListItem>
      <Divider component="li" variant="inset" />
      <ListItem>
        <ListItemIcon>
          <InboxIcon />
        </ListItemIcon>
        <ListItemText primary="Notifications" secondary="Email, push" />
      </ListItem>
    </List>
  ),
} satisfies Story;

export const Disabled = {
  render: (args) => (
    <List {...args}>
      <ListItem disablePadding>
        <ListItemButton>
          <ListItemIcon>
            <InboxIcon />
          </ListItemIcon>
          <ListItemText primary="Enabled" />
        </ListItemButton>
      </ListItem>
      <ListItem disablePadding>
        <ListItemButton disabled>
          <ListItemIcon>
            <DeleteIcon />
          </ListItemIcon>
          <ListItemText primary="Disabled" />
        </ListItemButton>
      </ListItem>
    </List>
  ),
} satisfies Story;
