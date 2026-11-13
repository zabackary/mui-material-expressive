import {
  Button,
  Card,
  CardActionArea,
  CardActions,
  CardContent,
  CardHeader,
  Stack,
  Typography,
} from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";

const content = [
  <CardHeader key="header" title="Card title" subheader="Supporting text" />,
  <CardContent key="content">
    <Typography variant="body2">
      Cards contain content and actions about a single subject.
    </Typography>
  </CardContent>,
  <CardActions key="actions" sx={{ justifyContent: "flex-end" }}>
    <Button variant="text" size="extraSmall">
      Cancel
    </Button>
    <Button variant="filled" size="extraSmall">
      Confirm
    </Button>
  </CardActions>,
];

const meta = {
  component: Card,
  subcomponents: { CardHeader, CardContent, CardActions, CardActionArea },
  args: {
    variant: "elevation",
    children: content,
    sx: { maxWidth: 360 },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["elevation", "filled", "outlined"],
    },
    children: { control: false },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Elevated = {} satisfies Story;

export const Filled = {
  args: { variant: "filled" },
} satisfies Story;

export const Outlined = {
  args: { variant: "outlined" },
} satisfies Story;

export const Clickable = {
  args: {
    children: (
      <CardActionArea>
        <CardContent>
          <Typography variant="h6">Clickable card</Typography>
          <Typography variant="body2">
            The whole card surface is interactive.
          </Typography>
        </CardContent>
      </CardActionArea>
    ),
  },
} satisfies Story;

export const AllVariants = {
  render: (args) => (
    <Stack direction="row" spacing={2} useFlexGap flexWrap="wrap">
      {(["elevation", "filled", "outlined"] as const).map((variant) => (
        <Card key={variant} {...args} variant={variant}>
          <CardHeader title={variant} subheader="Card variant" />
          <CardContent>
            <Typography variant="body2">
              Cards contain content and actions about a single subject.
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Stack>
  ),
  parameters: { controls: { exclude: ["variant", "children"] } },
} satisfies Story;
