import { Fab, Stack } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AddIcon, EditIcon } from "./helpers";

const colors = [
  "primary",
  "secondary",
  "tertiary",
  "surface",
  "surfaceLowered",
] as const;

const meta = {
  component: Fab,
  args: {
    color: "primary",
    size: "large",
    variant: "standard",
    disabled: false,
    "aria-label": "add",
    children: <AddIcon />,
  },
  argTypes: {
    color: { control: "select", options: colors },
    size: { control: "inline-radio", options: ["small", "medium", "large"] },
    variant: { control: "inline-radio", options: ["standard", "extended"] },
    children: { control: false },
  },
} satisfies Meta<typeof Fab>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const Colors = {
  render: (args) => (
    <Stack direction="row" spacing={2}>
      {colors.map((color) => (
        <Fab key={color} {...args} color={color} aria-label={`add ${color}`} />
      ))}
    </Stack>
  ),
  parameters: { controls: { exclude: ["color"] } },
} satisfies Story;

export const Sizes = {
  render: (args) => (
    <Stack direction="row" spacing={2} alignItems="center">
      {(["small", "medium", "large"] as const).map((size) => (
        <Fab key={size} {...args} size={size} aria-label={`add ${size}`} />
      ))}
    </Stack>
  ),
  parameters: { controls: { exclude: ["size"] } },
} satisfies Story;

export const Extended = {
  args: {
    variant: "extended",
    "aria-label": undefined,
    children: (
      <>
        <EditIcon sx={{ mr: 1.5 }} />
        Compose
      </>
    ),
  },
} satisfies Story;
