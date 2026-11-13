import { Button, IconButton, Stack, Tooltip } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { DeleteIcon } from "./helpers";

const meta = {
  component: Tooltip,
  args: {
    title: "Delete",
    placement: "bottom",
    arrow: false,
    children: (
      <IconButton aria-label="delete">
        <DeleteIcon />
      </IconButton>
    ),
  },
  argTypes: {
    placement: {
      control: "select",
      options: [
        "top-start",
        "top",
        "top-end",
        "left",
        "right",
        "bottom-start",
        "bottom",
        "bottom-end",
      ],
    },
    children: { control: false },
  },
  decorators: [
    (Story) => (
      <Stack alignItems="center" sx={{ p: 6 }}>
        <Story />
      </Stack>
    ),
  ],
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const AlwaysOpen = {
  args: { open: true },
} satisfies Story;

export const Arrow = {
  args: { arrow: true, open: true },
} satisfies Story;

export const Placements = {
  render: (args) => (
    <Stack direction="row" spacing={2}>
      {(["top", "right", "bottom", "left"] as const).map((placement) => (
        <Tooltip
          key={placement}
          {...args}
          title={placement}
          placement={placement}
        >
          <Button variant="outlined" size="extraSmall">
            {placement}
          </Button>
        </Tooltip>
      ))}
    </Stack>
  ),
  parameters: { controls: { exclude: ["placement", "title", "children"] } },
} satisfies Story;
