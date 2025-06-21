import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Typography,
} from "@mui/material";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  component: Accordion,
  subcomponents: {
    AccordionDetails,
    AccordionSummary,
  },
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const SummaryDetails = {
  render: (args) => (
    <Accordion {...args}>
      <AccordionSummary>
        <Typography>AccordionSummary</Typography>
      </AccordionSummary>
      <AccordionDetails>
        <Typography>
          The content of the accordion. It will be hidden by default, until the
          accordion is expanded.
        </Typography>
      </AccordionDetails>
    </Accordion>
  ),
  args: {
    children: "",
  },
} satisfies Story;

export const Many = {
  render: (args) => (
    <>
      <Accordion {...args}>
        <AccordionSummary>
          <Typography>
            AccordionSummary 1; this one is really long to demonstrate what
            happens.
          </Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            The content of the accordion. It will be hidden by default, until
            the accordion is expanded.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion {...args}>
        <AccordionSummary>
          <Typography>AccordionSummary 2</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            The content of the accordion. It will be hidden by default, until
            the accordion is expanded.
          </Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion {...args}>
        <AccordionSummary>
          <Typography>AccordionSummary 3</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            The content of the accordion. It will be hidden by default, until
            the accordion is expanded.
          </Typography>
        </AccordionDetails>
      </Accordion>
    </>
  ),
  args: {
    children: "",
  },
} satisfies Story;
