import { Alert, AlertTitle, Button, Stack } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  component: Alert,
  subcomponents: { AlertTitle },
  args: {
    severity: "info",
    variant: "standard",
    children: "This is an alert message.",
  },
  argTypes: {
    severity: {
      control: "select",
      options: ["success", "info", "warning", "error"],
    },
    variant: {
      control: "select",
      options: ["standard", "outlined", "filled"],
    },
  },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Info = {
  args: {
    severity: "info",
    children: "This is an info alert message.",
  },
} satisfies Story;

export const Success = {
  args: {
    severity: "success",
    children: "This is a success alert message.",
  },
} satisfies Story;

export const Warning = {
  args: {
    severity: "warning",
    children: "This is a warning alert message.",
  },
} satisfies Story;

// Not exported as `Error` to avoid shadowing the global `Error`.
export const ErrorSeverity = {
  name: "Error",
  args: {
    severity: "error",
    children: "This is an error alert message.",
  },
} satisfies Story;

export const WithTitleAndAction = {
  args: {
    children: (
      <>
        <AlertTitle>Update available</AlertTitle>A new version is ready to
        install.
      </>
    ),
    action: (
      <Button color="inherit" size="extraSmall">
        Update
      </Button>
    ),
  },
  argTypes: {
    children: { control: false },
    action: { control: false },
  },
} satisfies Story;

export const AllVariants = {
  render: (args) => (
    <Stack spacing={2}>
      {(["standard", "outlined", "filled"] as const).map((variant) =>
        (["success", "info", "warning", "error"] as const).map((severity) => (
          <Alert
            key={`${variant}-${severity}`}
            {...args}
            variant={variant}
            severity={severity}
          >
            {variant} {severity} alert
          </Alert>
        ))
      )}
    </Stack>
  ),
  parameters: {
    controls: { exclude: ["severity", "variant", "children"] },
  },
} satisfies Story;
