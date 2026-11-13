import {
  BottomNavigation,
  BottomNavigationAction,
  type BottomNavigationProps,
} from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { FavoriteIcon, HistoryIcon, HomeIcon, PlaceIcon } from "./helpers";

function ControlledBottomNavigation(props: BottomNavigationProps) {
  const [value, setValue] = useState(0);
  return (
    <BottomNavigation
      {...props}
      value={value}
      onChange={(_, newValue: number) => setValue(newValue)}
    >
      <BottomNavigationAction label="Home" icon={<HomeIcon />} />
      <BottomNavigationAction label="Recents" icon={<HistoryIcon />} />
      <BottomNavigationAction label="Favorites" icon={<FavoriteIcon />} />
      <BottomNavigationAction label="Nearby" icon={<PlaceIcon />} />
    </BottomNavigation>
  );
}

const meta = {
  component: BottomNavigation,
  subcomponents: {
    BottomNavigationAction,
  },
  args: {
    showLabels: true,
  },
  render: (args) => <ControlledBottomNavigation {...args} />,
} satisfies Meta<typeof BottomNavigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Standard = {} satisfies Story;

export const LabelsOnSelectedOnly = {
  args: { showLabels: false },
} satisfies Story;
