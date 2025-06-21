import { BottomNavigation, BottomNavigationAction, Box } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  component: BottomNavigation,
  subcomponents: {
    BottomNavigationAction,
  },
  args: {
    value: 0,
  },
} satisfies Meta<typeof BottomNavigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Standard = {
  render: ({ value, ...args }) => (
    <BottomNavigation {...args} showLabels value={value}>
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
  ),
  args: {
    value: 0,
  },
} satisfies Story;
