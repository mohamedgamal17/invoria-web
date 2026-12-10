import type { Meta, StoryObj } from '@storybook/angular';
import { IvTimelineItemComponent } from './timeline-item.component';
import { IvTimelineComponent } from './timeline.component';

const meta: Meta<IvTimelineItemComponent> = {
  title: 'UI/Timeline/IvTimelineItem',
  component: IvTimelineItemComponent,
  tags: ['autodocs'],
  args: {
    last: false,
    hasCustomMarker: false,
  },
};

export default meta;
type Story = StoryObj<IvTimelineItemComponent>;

export const Default: Story = {
  render: (args) => ({
    props: args,
    moduleMetadata: {
      imports: [IvTimelineComponent],
    },
    template: `
      <iv-timeline>
        <iv-timeline-item [last]="false">
          <span ivTimelineOpposite>09:00</span>
          <div>Order placed</div>
        </iv-timeline-item>
        <iv-timeline-item [last]="true">
          <span ivTimelineOpposite>11:30</span>
          <div>Order completed</div>
        </iv-timeline-item>
      </iv-timeline>
    `,
  }),
};
