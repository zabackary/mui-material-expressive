import { FormControlLabel, FormGroup, Switch } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  component: Switch,
  args: {
    defaultChecked: true,
    disabled: false,
    slotProps: { input: { "aria-label": "Demo switch" } },
  },
  argTypes: {
    slotProps: { control: false },
  },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const Unchecked = {
  args: { defaultChecked: false },
} satisfies Story;

export const States = {
  render: () => (
    <FormGroup>
      <FormControlLabel control={<Switch defaultChecked />} label="On" />
      <FormControlLabel control={<Switch />} label="Off" />
      <FormControlLabel
        control={<Switch defaultChecked disabled />}
        label="On, disabled"
      />
      <FormControlLabel control={<Switch disabled />} label="Off, disabled" />
    </FormGroup>
  ),
  parameters: { controls: { disable: true } },
} satisfies Story;
