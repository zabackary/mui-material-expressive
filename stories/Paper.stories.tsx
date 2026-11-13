import { Paper, Stack, Typography } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";

// In Material 3, elevation is expressed with tonal surface colors rather than
// shadows. The theme maps Paper elevations to the surface container tokens.

const meta = {
  component: Paper,
  args: {
    variant: "elevation",
    elevation: 1,
    square: false,
    children: <Typography>Paper content</Typography>,
    sx: { p: 3, width: 240 },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["elevation", "outlined", "filled"],
    },
    elevation: { control: { type: "range", min: 0, max: 24, step: 1 } },
    children: { control: false },
  },
} satisfies Meta<typeof Paper>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const Outlined = {
  args: { variant: "outlined" },
} satisfies Story;

export const Elevations = {
  render: (args) => (
    <Stack direction="row" spacing={2} useFlexGap flexWrap="wrap">
      {[0, 1, 2, 3, 4].map((elevation) => (
        <Paper
          key={elevation}
          {...args}
          variant="elevation"
          elevation={elevation}
          sx={{ p: 3, width: 160 }}
        >
          <Typography variant="body2">elevation {elevation}</Typography>
        </Paper>
      ))}
    </Stack>
  ),
  parameters: {
    controls: { exclude: ["variant", "elevation", "children", "sx"] },
  },
} satisfies Story;
