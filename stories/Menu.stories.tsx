import {
  Button,
  Divider,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  MenuList,
  Paper,
  Typography,
} from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { DeleteIcon, EditIcon, SendIcon } from "./helpers";

function MenuContents({ onClose }: { onClose?: () => void }) {
  return [
    <MenuItem key="edit" onClick={onClose}>
      <ListItemIcon>
        <EditIcon fontSize="small" />
      </ListItemIcon>
      <ListItemText>Edit</ListItemText>
      <Typography variant="body2" color="text.secondary">
        ⌘E
      </Typography>
    </MenuItem>,
    <MenuItem key="share" onClick={onClose} selected>
      <ListItemIcon>
        <SendIcon fontSize="small" />
      </ListItemIcon>
      <ListItemText>Share</ListItemText>
    </MenuItem>,
    <MenuItem key="disabled" disabled>
      <ListItemText>Disabled item</ListItemText>
    </MenuItem>,
    <Divider key="divider" />,
    <MenuItem key="delete" onClick={onClose}>
      <ListItemIcon>
        <DeleteIcon fontSize="small" />
      </ListItemIcon>
      <ListItemText>Delete</ListItemText>
    </MenuItem>,
  ];
}

function MenuDemo() {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const close = () => setAnchorEl(null);
  return (
    <>
      <Button
        variant="tonal"
        aria-controls={anchorEl ? "demo-menu" : undefined}
        aria-haspopup="menu"
        aria-expanded={anchorEl ? "true" : undefined}
        onClick={(event) => setAnchorEl(event.currentTarget)}
      >
        Open menu
      </Button>
      <Menu
        id="demo-menu"
        anchorEl={anchorEl}
        open={!!anchorEl}
        onClose={close}
      >
        {MenuContents({ onClose: close })}
      </Menu>
    </>
  );
}

const meta = {
  component: MenuItem,
  subcomponents: { Menu, MenuList },
  args: {
    dense: false,
    disabled: false,
    selected: false,
    divider: false,
    children: "Menu item",
  },
} satisfies Meta<typeof MenuItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SingleItem = {
  decorators: [
    (Story) => (
      <Paper elevation={2} sx={{ width: 240 }}>
        <MenuList>
          <Story />
        </MenuList>
      </Paper>
    ),
  ],
} satisfies Story;

export const InlineMenuList = {
  render: () => (
    <Paper elevation={2} sx={{ width: 240 }}>
      <MenuList>{MenuContents({})}</MenuList>
    </Paper>
  ),
  parameters: { controls: { disable: true } },
} satisfies Story;

export const PopoverMenu = {
  render: () => <MenuDemo />,
  parameters: { controls: { disable: true } },
} satisfies Story;
