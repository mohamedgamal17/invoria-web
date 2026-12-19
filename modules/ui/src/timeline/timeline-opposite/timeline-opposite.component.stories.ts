import type { Meta, StoryObj } from '@storybook/angular';
import { IvTimelineOppositeComponent } from './timeline-opposite.component';

const meta: Meta<IvTimelineOppositeComponent> = {
  title: 'UI/Timeline/Opposite',
  component: IvTimelineOppositeComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvTimelineOppositeComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvTimelineOppositeComponent] },
    template: `<iv-timeline-opposite>10:30 AM</iv-timeline-opposite>`,
  }),
};
