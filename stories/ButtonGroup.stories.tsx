// Partially based on the mui-storybook project, which is licensed under the MIT
// license.
// https://github.com/saitharunsai/mui-storybook

import {
  Button,
  ButtonGroup,
  ClickAwayListener,
  Grow,
  MenuItem,
  MenuList,
  Paper,
  Popper,
  Stack,
  type ButtonGroupProps,
} from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useRef, useState } from "react";
import { ArrowDropDownIcon } from "./helpers";

const variants = [
  "connected",
  "text",
  "outlined",
  "contained",
  "elevated",
  "filled",
  "tonal",
] as const;
const sizes = ["extraSmall", "small", "medium", "large", "extraLarge"] as const;

const buttons = [
  <Button key="one">One</Button>,
  <Button key="two">Two</Button>,
  <Button key="three">Three</Button>,
];

const meta = {
  component: ButtonGroup,
  subcomponents: {
    Button,
  },
  args: {
    variant: "connected",
    color: "primary",
    size: "small",
    orientation: "horizontal",
    fullWidth: false,
    disableElevation: false,
    disabled: false,
    "aria-label": "button group",
    children: buttons,
  },
  argTypes: {
    variant: { control: "select", options: variants },
    size: { control: "select", options: sizes },
    color: {
      control: "select",
      options: ["primary", "secondary", "tertiary", "surface", "inherit"],
    },
    orientation: {
      control: "inline-radio",
      options: ["horizontal", "vertical"],
    },
    children: { control: false },
  },
} satisfies Meta<typeof ButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Connected = {} satisfies Story;

export const ConnectedSizes = {
  render: (args) => (
    <Stack spacing={2} alignItems="flex-start">
      {sizes.map((size) => (
        <ButtonGroup
          key={size}
          {...args}
          size={size}
          aria-label={`${size} button group`}
        />
      ))}
    </Stack>
  ),
  parameters: { controls: { exclude: ["size"] } },
} satisfies Story;

export const ConnectedFullWidth = {
  args: { fullWidth: true },
} satisfies Story;

export const Variants = {
  render: (args) => (
    <Stack spacing={2} alignItems="flex-start">
      {variants.map((variant) => (
        <ButtonGroup
          key={variant}
          {...args}
          variant={variant}
          aria-label={`${variant} button group`}
        />
      ))}
    </Stack>
  ),
  parameters: { controls: { exclude: ["variant"] } },
} satisfies Story;

export const Vertical = {
  render: (args) => (
    <Stack direction="row" spacing={2}>
      {(["connected", "outlined", "contained", "text"] as const).map(
        (variant) => (
          <ButtonGroup
            key={variant}
            {...args}
            orientation="vertical"
            variant={variant}
            aria-label={`vertical ${variant} button group`}
          />
        )
      )}
    </Stack>
  ),
  parameters: { controls: { exclude: ["variant", "orientation"] } },
} satisfies Story;

export const DisableElevation = {
  args: { variant: "contained", disableElevation: true },
} satisfies Story;

const splitOptions = [
  "Create a merge commit",
  "Squash and merge",
  "Rebase and merge",
];

function SplitButtonDemo(props: ButtonGroupProps) {
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = useState(1);

  const handleClose = (event: Event) => {
    if (anchorRef.current?.contains(event.target as HTMLElement)) {
      return;
    }
    setOpen(false);
  };

  return (
    <>
      <ButtonGroup {...props} ref={anchorRef} aria-label="split button">
        <Button>{splitOptions[selectedIndex]}</Button>
        <Button
          aria-controls={open ? "split-button-menu" : undefined}
          aria-expanded={open ? "true" : undefined}
          aria-label="select merge strategy"
          aria-haspopup="menu"
          onClick={() => setOpen((prevOpen) => !prevOpen)}
        >
          <ArrowDropDownIcon />
        </Button>
      </ButtonGroup>
      <Popper
        sx={{ zIndex: 1 }}
        open={open}
        anchorEl={anchorRef.current}
        role={undefined}
        transition
        disablePortal
      >
        {({ TransitionProps, placement }) => (
          <Grow
            {...TransitionProps}
            style={{
              transformOrigin:
                placement === "bottom" ? "center top" : "center bottom",
            }}
          >
            <Paper elevation={2}>
              <ClickAwayListener onClickAway={handleClose}>
                <MenuList id="split-button-menu" autoFocusItem>
                  {splitOptions.map((option, index) => (
                    <MenuItem
                      key={option}
                      disabled={index === 2}
                      selected={index === selectedIndex}
                      onClick={() => {
                        setSelectedIndex(index);
                        setOpen(false);
                      }}
                    >
                      {option}
                    </MenuItem>
                  ))}
                </MenuList>
              </ClickAwayListener>
            </Paper>
          </Grow>
        )}
      </Popper>
    </>
  );
}

export const SplitButton = {
  render: ({ children: _children, ...args }) => <SplitButtonDemo {...args} />,
  parameters: { controls: { exclude: ["children", "orientation"] } },
} satisfies Story;
