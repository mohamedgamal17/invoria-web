import type { Meta, StoryObj } from '@storybook/angular';
import { IvTimelineContentComponent } from './timeline-content.component';

const meta: Meta<IvTimelineContentComponent> = {
  title: 'UI/Timeline/Content',
  component: IvTimelineContentComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvTimelineContentComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvTimelineContentComponent] },
    template: `<iv-timeline-content>Order created</iv-timeline-content>`,
  }),
};
