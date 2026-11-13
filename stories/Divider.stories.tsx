import { Box, Divider, Stack, Typography } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  component: Divider,
  args: {
    orientation: "horizontal",
    variant: "fullWidth",
    flexItem: false,
  },
  argTypes: {
    orientation: {
      control: "inline-radio",
      options: ["horizontal", "vertical"],
    },
    variant: {
      control: "select",
      options: ["fullWidth", "inset", "middle"],
    },
  },
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal = {
  render: (args) => (
    <Box sx={{ maxWidth: 360 }}>
      <Typography sx={{ py: 1 }}>Above the divider</Typography>
      <Divider {...args} />
      <Typography sx={{ py: 1 }}>Below the divider</Typography>
    </Box>
  ),
  parameters: { controls: { exclude: ["orientation", "flexItem"] } },
} satisfies Story;

export const Vertical = {
  args: { orientation: "vertical", flexItem: true },
  render: (args) => (
    <Stack direction="row" spacing={2} sx={{ height: 40 }}>
      <Typography>Left</Typography>
      <Divider {...args} />
      <Typography>Right</Typography>
    </Stack>
  ),
  parameters: { controls: { exclude: ["orientation"] } },
} satisfies Story;

export const WithText = {
  render: (args) => (
    <Box sx={{ maxWidth: 360 }}>
      <Divider {...args}>Section</Divider>
    </Box>
  ),
  parameters: { controls: { exclude: ["orientation", "flexItem"] } },
} satisfies Story;
