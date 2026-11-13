import {
  Stack,
  ToggleButton,
  ToggleButtonGroup,
  type ToggleButtonGroupProps,
} from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import {
  FormatBoldIcon,
  FormatItalicIcon,
  FormatUnderlinedIcon,
} from "./helpers";

// Selected toggle buttons animate in a check mark, following the Material 3
// segmented button design.

function ExclusiveGroup(props: ToggleButtonGroupProps) {
  const [value, setValue] = useState<string | null>("day");
  return (
    <ToggleButtonGroup
      {...props}
      exclusive
      value={value}
      onChange={(_, v: string | null) => setValue(v)}
      aria-label="time range"
    >
      <ToggleButton value="day">Day</ToggleButton>
      <ToggleButton value="week">Week</ToggleButton>
      <ToggleButton value="month">Month</ToggleButton>
      <ToggleButton value="year">Year</ToggleButton>
    </ToggleButtonGroup>
  );
}

function MultipleGroup(props: ToggleButtonGroupProps) {
  const [value, setValue] = useState<string[]>(["bold"]);
  return (
    <ToggleButtonGroup
      {...props}
      value={value}
      onChange={(_, v: string[]) => setValue(v)}
      aria-label="text formatting"
    >
      <ToggleButton value="bold" aria-label="bold">
        <FormatBoldIcon />
      </ToggleButton>
      <ToggleButton value="italic" aria-label="italic">
        <FormatItalicIcon />
      </ToggleButton>
      <ToggleButton value="underlined" aria-label="underlined">
        <FormatUnderlinedIcon />
      </ToggleButton>
    </ToggleButtonGroup>
  );
}

function StandaloneToggle() {
  const [selected, setSelected] = useState(false);
  return (
    <ToggleButton
      value="check"
      selected={selected}
      onChange={() => setSelected((s) => !s)}
    >
      Standalone
    </ToggleButton>
  );
}

const meta = {
  component: ToggleButtonGroup,
  subcomponents: { ToggleButton },
  args: {
    size: "medium",
    orientation: "horizontal",
    disabled: false,
    fullWidth: false,
  },
  argTypes: {
    size: { control: "inline-radio", options: ["small", "medium", "large"] },
    orientation: {
      control: "inline-radio",
      options: ["horizontal", "vertical"],
    },
  },
} satisfies Meta<typeof ToggleButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Exclusive = {
  render: (args) => <ExclusiveGroup {...args} />,
} satisfies Story;

export const Multiple = {
  render: (args) => <MultipleGroup {...args} />,
} satisfies Story;

export const Standalone = {
  render: () => (
    <Stack direction="row">
      <StandaloneToggle />
    </Stack>
  ),
  parameters: { controls: { disable: true } },
} satisfies Story;
