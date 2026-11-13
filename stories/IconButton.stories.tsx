import { IconButton, Stack } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { DeleteIcon, FavoriteIcon, SettingsIcon } from "./helpers";

const meta = {
  component: IconButton,
  args: {
    color: "inherit",
    size: "medium",
    disabled: false,
    edge: false,
    "aria-label": "favorite",
    children: <FavoriteIcon />,
  },
  argTypes: {
    color: {
      control: "select",
      options: ["inherit", "default", "primary", "secondary", "error"],
    },
    size: { control: "inline-radio", options: ["small", "medium", "large"] },
    edge: { control: "select", options: [false, "start", "end"] },
    children: { control: false },
  },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const Sizes = {
  render: (args) => (
    <Stack direction="row" spacing={1} alignItems="center">
      {(["small", "medium", "large"] as const).map((size) => (
        <IconButton
          key={size}
          {...args}
          size={size}
          aria-label={`settings ${size}`}
        >
          <SettingsIcon fontSize={size} />
        </IconButton>
      ))}
    </Stack>
  ),
  parameters: { controls: { exclude: ["size", "children"] } },
} satisfies Story;

export const Colors = {
  render: (args) => (
    <Stack direction="row" spacing={1}>
      {(["inherit", "primary", "secondary", "error"] as const).map((color) => (
        <IconButton
          key={color}
          {...args}
          color={color}
          aria-label={`delete ${color}`}
        >
          <DeleteIcon />
        </IconButton>
      ))}
    </Stack>
  ),
  parameters: { controls: { exclude: ["color", "children"] } },
} satisfies Story;

export const Disabled = {
  args: { disabled: true },
} satisfies Story;
