import {
  Button,
  IconButton,
  Snackbar,
  SnackbarContent,
  Stack,
} from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState, type ReactNode } from "react";
import { CloseIcon } from "./helpers";

const meta = {
  component: SnackbarContent,
  subcomponents: { Snackbar },
  args: {
    message: "Message archived",
  },
  argTypes: {
    action: { control: false },
  },
} satisfies Meta<typeof SnackbarContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const WithAction = {
  args: {
    action: (
      <Stack direction="row" alignItems="center">
        <Button color="inherit" variant="text" size="extraSmall">
          Undo
        </Button>
        <IconButton aria-label="close" size="small">
          <CloseIcon fontSize="small" />
        </IconButton>
      </Stack>
    ),
  },
} satisfies Story;

export const LongerMessage = {
  args: {
    message:
      "Two-line snackbars are useful for messages that need a little more room to explain what happened.",
    action: (
      <Button color="inherit" variant="text" size="extraSmall">
        Action
      </Button>
    ),
  },
} satisfies Story;

function SnackbarDemo({ message }: { message?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Button variant="tonal" onClick={() => setOpen(true)}>
        Show snackbar
      </Button>
      <Snackbar
        open={open}
        autoHideDuration={4000}
        onClose={close}
        message={message}
        action={
          <Button
            color="inherit"
            variant="text"
            size="extraSmall"
            onClick={close}
          >
            Undo
          </Button>
        }
      />
    </>
  );
}

export const Triggered = {
  render: (args) => <SnackbarDemo message={args.message} />,
} satisfies Story;
