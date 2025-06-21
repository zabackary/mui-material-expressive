import { BottomNavigation, BottomNavigationAction, Box } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

const meta = {
  component: BottomNavigation,
  subcomponents: {
    BottomNavigationAction,
  },
  args: {
    showLabels: true,
  },
} satisfies Meta<typeof BottomNavigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Standard = {
  render: ({ ...args }) => {
    const [state, setState] = useState(0);
    return (
      <BottomNavigation
        {...args}
        value={state}
        onChange={(_, x) => setState(x)}
      >
        <BottomNavigationAction
          label="Recents"
          icon={
            <Box
              sx={{
                width: "1em",
                height: "1em",
                fontSize: "1em",
                verticalAlign: "middle",
                overflow: "hidden",
                display: "inline-block",
                flexShrink: 0,
              }}
            >
              ☰
            </Box>
          }
        />
        <BottomNavigationAction
          label="Favorites"
          icon={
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
          }
        />
        <BottomNavigationAction
          label="Nearby"
          icon={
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
          }
        />
      </BottomNavigation>
    );
  },
  args: {},
} satisfies Story;
