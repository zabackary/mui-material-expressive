import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Typography,
} from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ExpandMoreIcon } from "./helpers";

const detailsText = (
  <Typography>
    The content of the accordion. It will be hidden by default, until the
    accordion is expanded.
  </Typography>
);
const details = <AccordionDetails>{detailsText}</AccordionDetails>;

const meta = {
  component: Accordion,
  subcomponents: {
    AccordionSummary,
    AccordionDetails,
  },
  args: {
    disabled: false,
    disableGutters: false,
    children: [
      <AccordionSummary key="summary" expandIcon={<ExpandMoreIcon />}>
        <Typography>Accordion summary</Typography>
      </AccordionSummary>,
      <AccordionDetails key="details">{detailsText}</AccordionDetails>,
    ],
  },
  argTypes: {
    children: { control: false },
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default = {} satisfies Story;

export const DefaultExpanded = {
  args: { defaultExpanded: true },
} satisfies Story;

export const Disabled = {
  args: { disabled: true },
} satisfies Story;

export const Group = {
  render: (args) => (
    <Box>
      <Accordion {...args}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>
            Accordion 1; this one is really long to demonstrate what happens
            when the summary wraps onto multiple lines.
          </Typography>
        </AccordionSummary>
        {details}
      </Accordion>
      <Accordion {...args}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>Accordion 2</Typography>
        </AccordionSummary>
        {details}
      </Accordion>
      <Accordion {...args}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>Accordion 3</Typography>
        </AccordionSummary>
        {details}
      </Accordion>
    </Box>
  ),
} satisfies Story;
