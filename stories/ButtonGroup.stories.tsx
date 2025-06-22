// This file is borrowed from the mui-storybook project, which is licensed under
// the MIT license.
// https://github.com/saitharunsai/mui-storybook

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import ButtonGroup, { type ButtonGroupProps } from "@mui/material/ButtonGroup";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import Grow from "@mui/material/Grow";
import MenuItem from "@mui/material/MenuItem";
import MenuList from "@mui/material/MenuList";
import Paper from "@mui/material/Paper";
import Popper from "@mui/material/Popper";
import type { Meta, StoryObj } from "@storybook/react-vite/*";
import React, { useRef, useState } from "react";

const meta = {
  component: ButtonGroup,
  subcomponents: {
    Button,
  },
  args: {
    variant: "tonal",
    color: "primary",
    size: "medium",
    fullWidth: false,
    disableElevation: false,
    disableFocusRipple: false,
    disabled: false,
  },
} as Meta<typeof ButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (props) => (
    <ButtonGroup
      variant="contained"
      aria-label="outlined primary button group"
      {...props}
    >
      <Button>One</Button>
      <Button>Two</Button>
      <Button>Three</Button>
    </ButtonGroup>
  ),
};

export const Connected: Story = {
  render: (props) => (
    <ButtonGroup
      aria-label="outlined primary button group"
      {...props}
      variant="connected"
    >
      <Button>One</Button>
      <Button>Two</Button>
      <Button>Three</Button>
    </ButtonGroup>
  ),
};

export const VariantButtonGroup: Story = {
  render: (props) => (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        "& > *": {
          m: 1,
        },
      }}
    >
      <ButtonGroup
        variant="outlined"
        aria-label="outlined button group"
        {...props}
      >
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </ButtonGroup>
      <ButtonGroup variant="text" aria-label="text button group" {...props}>
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </ButtonGroup>
    </Box>
  ),
};

export const GroupSizesColors: Story = {
  render: (props) => (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        "& > *": {
          m: 1,
        },
      }}
    >
      <ButtonGroup
        aria-label="extra small button group"
        {...props}
        size="extraSmall"
      >
        {buttons}
      </ButtonGroup>
      <ButtonGroup aria-label="small button group" {...props} size="small">
        {buttons}
      </ButtonGroup>
      <ButtonGroup
        color="secondary"
        aria-label="medium secondary button group"
        {...props}
        size="medium"
      >
        {buttons}
      </ButtonGroup>
      <ButtonGroup aria-label="large button group" {...props} size="large">
        {buttons}
      </ButtonGroup>
      <ButtonGroup
        aria-label="extra large button group"
        {...props}
        size="extraLarge"
      >
        {buttons}
      </ButtonGroup>
    </Box>
  ),
};

const buttons = [
  <Button key="one">One</Button>,
  <Button key="two">Two</Button>,
  <Button key="three">Three</Button>,
];

export const GroupOrientation: Story = {
  render: (props) => (
    <Box
      sx={{
        display: "flex",
        "& > *": {
          m: 1,
        },
      }}
    >
      <ButtonGroup
        orientation="vertical"
        aria-label="vertical outlined button group"
        {...props}
      >
        {buttons}
      </ButtonGroup>
      <ButtonGroup
        orientation="vertical"
        aria-label="vertical contained button group"
        {...props}
        variant="contained"
      >
        {buttons}
      </ButtonGroup>
      <ButtonGroup
        orientation="vertical"
        aria-label="vertical contained button group"
        {...props}
        variant="text"
      >
        {buttons}
      </ButtonGroup>
    </Box>
  ),
};

const options = [
  "Create a merge commit",
  "Squash and merge",
  "Rebase and merge",
];

export function SplitButton(props: ButtonGroupProps) {
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = useState(1);

  const handleClick = () => {
    console.info(`You clicked ${options[selectedIndex]}`);
  };

  const handleMenuItemClick = (
    event: React.MouseEvent<HTMLLIElement, MouseEvent>,
    index: number
  ) => {
    setSelectedIndex(index);
    setOpen(false);
  };

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = (event: Event) => {
    if (
      anchorRef.current &&
      anchorRef.current.contains(event.target as HTMLElement)
    ) {
      return;
    }

    setOpen(false);
  };

  return (
    <React.Fragment>
      <ButtonGroup
        variant="contained"
        ref={anchorRef}
        aria-label="split button"
        {...props}
      >
        <Button onClick={handleClick}>{options[selectedIndex]}</Button>
        <Button
          size="small"
          aria-controls={open ? "split-button-menu" : undefined}
          aria-expanded={open ? "true" : undefined}
          aria-label="select merge strategy"
          aria-haspopup="menu"
          onClick={handleToggle}
        >
          ^
        </Button>
      </ButtonGroup>
      <Popper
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
            <Paper>
              <ClickAwayListener onClickAway={handleClose}>
                <MenuList id="split-button-menu">
                  {options.map((option, index) => (
                    <MenuItem
                      key={option}
                      disabled={index === 2}
                      selected={index === selectedIndex}
                      onClick={(event) => handleMenuItemClick(event, index)}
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
    </React.Fragment>
  );
}

export function DisableElevation(props: ButtonGroupProps) {
  return (
    <ButtonGroup disableElevation variant="contained" {...props}>
      <Button>One</Button>
      <Button>Two</Button>
    </ButtonGroup>
  );
}
