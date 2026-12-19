import type { Meta, StoryObj } from '@storybook/angular';
import {
  IvTimelineComponent,
  IvTimelineContentComponent,
  IvTimelineItemComponent,
  IvTimelineMarkerComponent,
  IvTimelineOppositeComponent,
} from '../index';

const meta: Meta<IvTimelineItemComponent> = {
  title: 'UI/Timeline/IvTimelineItem',
  component: IvTimelineItemComponent,
  tags: ['autodocs'],
  args: {},
};

export default meta;
type Story = StoryObj<IvTimelineItemComponent>;

const timelineImports = [
  IvTimelineComponent,
  IvTimelineItemComponent,
  IvTimelineOppositeComponent,
  IvTimelineMarkerComponent,
  IvTimelineContentComponent,
];

export const Default: Story = {
  render: (args) => ({
    props: args,
    moduleMetadata: {
      imports: timelineImports,
    },
    template: `
      <iv-timeline>
        <iv-timeline-item>
          <iv-timeline-opposite>09:00</iv-timeline-opposite>
          <iv-timeline-content>Order placed</iv-timeline-content>
        </iv-timeline-item>
        <iv-timeline-item>
          <iv-timeline-opposite>11:30</iv-timeline-opposite>
          <iv-timeline-content>Order completed</iv-timeline-content>
        </iv-timeline-item>
      </iv-timeline>
    `,
  }),
};
