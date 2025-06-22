// This file is borrowed from the mui-storybook project, which is licensed under
// the MIT license.
// https://github.com/saitharunsai/mui-storybook

import { Button as MUIButton } from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite/*";

interface ButtonProps {
  /**
   * The variant to use.
   * @default 'text'
   */
  variant?: "text" | "outlined" | "contained";
  /**
   * The color of the component. It supports those theme colors that make sense for this component.
   * @default 'primary'
   */
  color?:
    | "inherit"
    | "primary"
    | "secondary"
    | "success"
    | "error"
    | "info"
    | "warning";
  /**
   * If `true`, the button will take up the full width of its container.
   * @default false
   */
  fullWidth?: boolean;
  /**
   * If `true`, the component is disabled.
   * @default false
   */
  disabled?: boolean;
  /**
   * If `true`, no elevation is used.
   * @default false
   */
  disableElevation?: boolean;
  /**
   * If `true`, the  keyboard focus ripple is disabled.
   * @default false
   */
  disableFocusRipple?: boolean;

  /**
   * The URL to link to when the button is clicked.
   * If defined, an `a` element will be used as the root node.
   */
  href?: string;
  /**
   * The size of the component.
   * `small` is equivalent to the dense button styling.
   * @default 'medium'
   */
  size?: "small" | "medium" | "large";
  content?: string;
}

const Button: React.FC<ButtonProps> = ({ content = "Button", ...props }) => {
  return <MUIButton {...props}>{content}</MUIButton>;
};

const meta = {
  component: Button,
  args: {
    variant: "text",
    color: "primary",
    fullWidth: false,
    disabled: false,
    disableElevation: false,
    disableFocusRipple: false,
    size: "medium",
  },
} as Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (props) => <Button {...props} />,
  args: {},
};
