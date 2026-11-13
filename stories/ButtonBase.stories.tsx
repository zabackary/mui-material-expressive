import { ButtonBase, Stack, Typography } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";

// ButtonBase is the foundation for all buttons. The theme replaces MUI's focus
// ripple with an animated Material 3 focus ring (tab to the button to see it)
// and tunes the touch ripple.

const meta = {
  component: ButtonBase,
  args: {
    disabled: false,
    disableRipple: false,
    children: "ButtonBase",
    sx: {
      px: 3,
      py: 1.5,
      borderRadius: "12px",
      bgcolor: "surfaceContainerHighest.main",
      color: "onSurface.main",
    },
  },
  argTypes: {
    children: { control: "text" },
  },
} satisfies Meta<typeof ButtonBase>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const FocusRingCustomization = {
  render: (args) => (
    <Stack spacing={2} alignItems="flex-start">
      <Typography variant="body2">
        Use the Tab key to move focus between the buttons. The focus ring can be
        customized with CSS variables.
      </Typography>
      <Stack direction="row" spacing={3}>
        <ButtonBase {...args}>Default ring</ButtonBase>
        <ButtonBase
          {...args}
          sx={{
            ...args.sx,
            borderRadius: "24px",
            "--mui-button-base-focus-ring-radius": "24px",
          }}
        >
          Rounder ring
        </ButtonBase>
        <ButtonBase
          {...args}
          sx={{
            ...args.sx,
            "--mui-button-base-focus-ring-color": (theme) =>
              theme.palette.tertiary.main,
          }}
        >
          Tertiary ring
        </ButtonBase>
        <ButtonBase
          {...args}
          sx={{ ...args.sx, "--mui-button-base-focus-ring-enable": 0 }}
        >
          No ring
        </ButtonBase>
      </Stack>
    </Stack>
  ),
  parameters: { controls: { exclude: ["children", "sx"] } },
} satisfies Story;
