import { Chip, Stack } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { FavoriteIcon } from "./helpers";

const variants = ["filled", "outlined", "elevated", "tonal"] as const;

const meta = {
  component: Chip,
  args: {
    label: "Chip",
    variant: "outlined",
    color: "default",
    size: "medium",
    disabled: false,
    clickable: false,
  },
  argTypes: {
    variant: { control: "select", options: variants },
    color: {
      control: "select",
      options: ["default", "primary", "secondary", "tertiary", "error"],
    },
    size: { control: "inline-radio", options: ["small", "medium"] },
  },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const Variants = {
  render: (args) => (
    <Stack direction="row" spacing={1}>
      {variants.map((variant) => (
        <Chip key={variant} {...args} variant={variant} label={variant} />
      ))}
    </Stack>
  ),
  parameters: { controls: { exclude: ["variant", "label"] } },
} satisfies Story;

export const WithIcon = {
  args: { icon: <FavoriteIcon /> },
} satisfies Story;

export const Deletable = {
  args: {
    onDelete: fn(),
  },
} satisfies Story;

export const Clickable = {
  args: { clickable: true, onClick: fn() },
} satisfies Story;

export const Tertiary = {
  args: { color: "tertiary", variant: "filled" },
} satisfies Story;
