import { Alert, type AlertProps } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";

interface Props extends AlertProps {
  content: string;
}

const meta = {
  component: Alert,
  args: {
    severity: "info",
    content: "This is an alert message.",
    variant: "outlined",
  },
} satisfies Meta<Props>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info = {
  render: ({ content, ...args }) => <Alert {...args}>{content}</Alert>,
  args: {
    severity: "info",
    content: "This is an info alert message.",
  },
} satisfies Story;

export const Success = {
  render: ({ content, ...args }) => <Alert {...args}>{content}</Alert>,
  args: {
    severity: "success",
    content: "This is a success alert message.",
  },
} satisfies Story;

export const Warning = {
  render: ({ content, ...args }) => <Alert {...args}>{content}</Alert>,
  args: {
    severity: "warning",
    content: "This is a warning alert message.",
  },
} satisfies Story;

export const Error = {
  render: ({ content, ...args }) => <Alert {...args}>{content}</Alert>,
  args: {
    severity: "error",
    content: "This is an error alert message.",
  },
} satisfies Story;
