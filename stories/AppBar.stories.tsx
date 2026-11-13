import {
  AppBar,
  Box,
  IconButton,
  Toolbar,
  Typography,
  type AppBarProps,
} from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { MenuIcon, SearchIcon, SettingsIcon } from "./helpers";

type Props = AppBarProps & { title: string };

const meta = {
  component: AppBar,
  subcomponents: {
    Toolbar,
  },
  args: {
    title: "Title",
    // The default `fixed` position would overlay the Storybook canvas.
    position: "static",
    color: "primary",
  },
  argTypes: {
    position: {
      control: "select",
      options: ["static", "relative", "sticky", "fixed", "absolute"],
    },
    color: {
      control: "select",
      options: ["default", "primary", "inherit", "transparent"],
    },
  },
  render: ({ title, ...args }) => (
    <AppBar {...args}>
      <Toolbar>
        <IconButton edge="start" aria-label="menu" sx={{ mr: 2 }}>
          <MenuIcon />
        </IconButton>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          {title}
        </Typography>
        <IconButton aria-label="search">
          <SearchIcon />
        </IconButton>
        <IconButton edge="end" aria-label="settings">
          <SettingsIcon />
        </IconButton>
      </Toolbar>
    </AppBar>
  ),
} satisfies Meta<Props>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Standard = {} satisfies Story;

export const ColorDefault = {
  args: { color: "default" },
} satisfies Story;

export const Elevated = {
  args: { elevation: 3 },
} satisfies Story;

export const WithContent = {
  render: ({ title, ...args }) => (
    <Box sx={{ height: 300, overflow: "auto" }}>
      <AppBar {...args} position="sticky">
        <Toolbar>
          <IconButton edge="start" aria-label="menu" sx={{ mr: 2 }}>
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="div">
            {title}
          </Typography>
        </Toolbar>
      </AppBar>
      <Box sx={{ p: 2 }}>
        {Array.from({ length: 20 }, (_, i) => (
          <Typography key={i} paragraph>
            Scroll to see the app bar stay pinned to the top. Paragraph {i + 1}.
          </Typography>
        ))}
      </Box>
    </Box>
  ),
  argTypes: {
    position: { control: false },
  },
} satisfies Story;
