import { Button, Stack } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { AddIcon, SendIcon } from "./helpers";

const variants = [
  "text",
  "outlined",
  "contained",
  "elevated",
  "filled",
  "tonal",
] as const;
const sizes = ["extraSmall", "small", "medium", "large", "extraLarge"] as const;
const colors = [
  "primary",
  "secondary",
  "tertiary",
  "surface",
  "error",
  "inherit",
] as const;

const meta = {
  component: Button,
  args: {
    children: "Button",
    variant: "filled",
    color: "primary",
    size: "small",
    disabled: false,
    fullWidth: false,
    disableElevation: false,
  },
  argTypes: {
    variant: { control: "select", options: variants },
    size: { control: "select", options: sizes },
    color: { control: "select", options: colors },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const Variants = {
  render: (args) => (
    <Stack direction="row" spacing={2} useFlexGap flexWrap="wrap">
      {variants.map((variant) => (
        <Button key={variant} {...args} variant={variant}>
          {variant}
        </Button>
      ))}
    </Stack>
  ),
  parameters: { controls: { exclude: ["variant", "children"] } },
} satisfies Story;

export const Sizes = {
  render: (args) => (
    <Stack
      direction="row"
      spacing={2}
      useFlexGap
      flexWrap="wrap"
      alignItems="center"
    >
      {sizes.map((size) => (
        <Button key={size} {...args} size={size}>
          {size}
        </Button>
      ))}
    </Stack>
  ),
  parameters: { controls: { exclude: ["size", "children"] } },
} satisfies Story;

export const Colors = {
  args: { variant: "contained" },
  render: (args) => (
    <Stack direction="row" spacing={2} useFlexGap flexWrap="wrap">
      {colors.map((color) => (
        <Button key={color} {...args} color={color}>
          {color}
        </Button>
      ))}
    </Stack>
  ),
  parameters: { controls: { exclude: ["color", "children"] } },
} satisfies Story;

export const WithIcons = {
  render: (args) => (
    <Stack direction="row" spacing={2}>
      <Button {...args} startIcon={<AddIcon />}>
        Create
      </Button>
      <Button {...args} endIcon={<SendIcon />}>
        Send
      </Button>
    </Stack>
  ),
  parameters: { controls: { exclude: ["children"] } },
} satisfies Story;

export const Disabled = {
  render: (args) => (
    <Stack direction="row" spacing={2} useFlexGap flexWrap="wrap">
      {variants.map((variant) => (
        <Button key={variant} {...args} variant={variant} disabled>
          {variant}
        </Button>
      ))}
    </Stack>
  ),
  parameters: { controls: { exclude: ["variant", "disabled", "children"] } },
} satisfies Story;

export const Link = {
  args: { href: "#", children: "Link button" },
} satisfies Story;
