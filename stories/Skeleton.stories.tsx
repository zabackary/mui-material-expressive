import { Box, Skeleton, Stack } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  component: Skeleton,
  args: {
    variant: "text",
    // The theme defaults this to "wave".
    animation: "wave",
    width: 240,
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["text", "rectangular", "rounded", "circular"],
    },
    animation: { control: "select", options: ["wave", "pulse", false] },
  },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Text = {} satisfies Story;

export const Variants = {
  render: (args) => (
    <Stack spacing={1}>
      <Skeleton
        {...args}
        variant="text"
        width={240}
        sx={{ fontSize: "1rem" }}
      />
      <Skeleton {...args} variant="circular" width={40} height={40} />
      <Skeleton {...args} variant="rectangular" width={240} height={60} />
      <Skeleton {...args} variant="rounded" width={240} height={60} />
    </Stack>
  ),
  parameters: { controls: { exclude: ["variant", "width", "height"] } },
} satisfies Story;

export const CardPlaceholder = {
  render: (args) => (
    <Box sx={{ width: 300 }}>
      <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
        <Skeleton {...args} variant="circular" width={40} height={40} />
        <Box sx={{ flexGrow: 1 }}>
          <Skeleton {...args} variant="text" width="80%" />
          <Skeleton {...args} variant="text" width="40%" />
        </Box>
      </Stack>
      <Skeleton {...args} variant="rounded" width="100%" height={160} />
    </Box>
  ),
  parameters: { controls: { exclude: ["variant", "width", "height"] } },
} satisfies Story;
