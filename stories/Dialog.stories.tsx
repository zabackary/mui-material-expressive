import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  type DialogProps,
} from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

function DialogDemo({ open: initialOpen, ...props }: DialogProps) {
  const [open, setOpen] = useState(initialOpen);
  const close = () => setOpen(false);
  return (
    <>
      <Button variant="tonal" onClick={() => setOpen(true)}>
        Open dialog
      </Button>
      <Dialog {...props} open={open} onClose={close}>
        <DialogTitle>Discard draft?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Your unsaved changes will be lost. This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button variant="text" size="extraSmall" onClick={close}>
            Cancel
          </Button>
          <Button variant="text" size="extraSmall" onClick={close}>
            Discard
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

const meta = {
  component: Dialog,
  subcomponents: {
    DialogTitle,
    DialogContent,
    DialogContentText,
    DialogActions,
  },
  args: {
    open: false,
    fullScreen: false,
    fullWidth: false,
    maxWidth: "sm",
  },
  argTypes: {
    maxWidth: {
      control: "select",
      options: ["xs", "sm", "md", "lg", "xl", false],
    },
  },
  // Remount when `open` changes so the control toggles the dialog.
  render: (args) => <DialogDemo key={String(args.open)} {...args} />,
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const FullScreen = {
  args: { fullScreen: true },
} satisfies Story;
