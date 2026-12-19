import type { Meta, StoryObj } from '@storybook/angular';
import { IvTimelineMarkerComponent } from './timeline-marker.component';

const meta: Meta<IvTimelineMarkerComponent> = {
  title: 'UI/Timeline/Marker',
  component: IvTimelineMarkerComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvTimelineMarkerComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvTimelineMarkerComponent] },
    template: `<iv-timeline-marker>●</iv-timeline-marker>`,
  }),
};
