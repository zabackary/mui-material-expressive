import { Box, Tab, Tabs, type TabsProps } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { FavoriteIcon, HistoryIcon, PlaceIcon } from "./helpers";

function ControlledTabs({
  withIcons,
  count = 3,
  ...props
}: TabsProps & { withIcons?: boolean; count?: number }) {
  const [value, setValue] = useState(0);
  const icons = [<HistoryIcon />, <FavoriteIcon />, <PlaceIcon />];
  return (
    <Box sx={{ borderBottom: 1, borderColor: "outlineVariant.main" }}>
      <Tabs {...props} value={value} onChange={(_, v: number) => setValue(v)}>
        {Array.from({ length: count }, (_, i) => (
          <Tab
            key={i}
            label={
              ["Recents", "Favorites", "Nearby"][i % 3] +
              (count > 3 ? ` ${i + 1}` : "")
            }
            icon={withIcons ? icons[i % 3] : undefined}
            iconPosition="top"
          />
        ))}
      </Tabs>
    </Box>
  );
}

const meta = {
  component: Tabs,
  subcomponents: { Tab },
  args: {
    variant: "standard",
    centered: false,
    textColor: "primary",
    indicatorColor: "primary",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["standard", "scrollable", "fullWidth"],
    },
    textColor: {
      control: "select",
      options: ["primary", "secondary", "inherit"],
    },
    indicatorColor: {
      control: "select",
      options: ["primary", "secondary"],
    },
  },
  render: (args) => <ControlledTabs {...args} />,
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Standard = {} satisfies Story;

export const WithIcons = {
  render: (args) => <ControlledTabs {...args} withIcons />,
} satisfies Story;

export const FullWidth = {
  args: { variant: "fullWidth" },
} satisfies Story;

export const Scrollable = {
  args: { variant: "scrollable", scrollButtons: "auto" },
  render: (args) => (
    <Box sx={{ maxWidth: 360 }}>
      <ControlledTabs {...args} count={10} />
    </Box>
  ),
} satisfies Story;
