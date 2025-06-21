import {
  AppBar,
  Box,
  IconButton,
  Toolbar,
  Typography,
  type AppBarProps,
} from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";

interface Props extends AppBarProps {
  title: string;
}

const meta = {
  component: AppBar,
  subcomponents: {
    Toolbar,
  },
  args: {
    title: "AppBar Title",
  },
} satisfies Meta<Props>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Standard = {
  render: ({ title, ...args }) => (
    <AppBar {...args}>
      <Toolbar>
        <IconButton
          size="large"
          edge="start"
          color="inherit"
          aria-label="menu"
          sx={{ mr: 2 }}
        >
          <Box
            sx={{
              width: "1em",
              height: "1em",
              fontSize: "1em",
              verticalAlign: "middle",
              overflow: "hidden",
            }}
          >
            ☰
          </Box>
        </IconButton>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          {title}
        </Typography>
      </Toolbar>
    </AppBar>
  ),
  args: {
    title: "This is a standard AppBar title.",
  },
} satisfies Story;
