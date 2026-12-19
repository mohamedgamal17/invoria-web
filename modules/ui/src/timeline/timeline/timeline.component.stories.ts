import type { Meta, StoryObj } from '@storybook/angular';
import { IvTagComponent } from '../../tag';
import { IvTimelineComponent } from './timeline.component';
import {
  IvTimelineContentComponent,
  IvTimelineItemComponent,
  IvTimelineMarkerComponent,
  IvTimelineOppositeComponent,
} from '../index';

const SAMPLE_EVENTS = [
  { status: 'Created', tone: 'neutral' as const, at: 'Today, 09:15 AM', detail: 'Draft submitted by buyer.' },
  { status: 'Approved', tone: 'info' as const, at: 'Today, 10:40 AM', detail: 'Verified against budget.' },
  { status: 'Received', tone: 'success' as const, at: 'Today, 02:10 PM', detail: 'All 40 units checked into Cairo Warehouse.' },
];

const meta: Meta<IvTimelineComponent> = {
  title: 'UI/Timeline/IvTimeline',
  component: IvTimelineComponent,
  tags: ['autodocs'],
  argTypes: {
    align: {
      control: { type: 'select' },
      options: ['left', 'right', 'alternate'],
    },
    layout: {
      control: { type: 'select' },
      options: ['vertical', 'horizontal'],
    },
  },
  args: {
    align: 'left',
    layout: 'vertical',
  },
};

export default meta;
type Story = StoryObj<IvTimelineComponent>;

const timelineImports = [
  IvTagComponent,
  IvTimelineComponent,
  IvTimelineItemComponent,
  IvTimelineOppositeComponent,
  IvTimelineMarkerComponent,
  IvTimelineContentComponent,
];

export const Default: Story = {
  render: (args) => ({
    props: { ...args, events: SAMPLE_EVENTS },
    moduleMetadata: {
      imports: timelineImports,
    },
    template: `
      <div class="max-w-lg">
        <iv-timeline [align]="align" [layout]="layout">
          @for (event of events; track event.status) {
            <iv-timeline-item>
              <iv-timeline-marker>
                <iv-tag [value]="event.status" [tone]="event.tone" size="xs" />
              </iv-timeline-marker>
              <iv-timeline-content>
                <div class="space-y-1">
                  <div class="text-xs text-muted-foreground">{{ event.at }}</div>
                  <div class="text-sm font-medium">{{ event.detail }}</div>
                </div>
              </iv-timeline-content>
            </iv-timeline-item>
          }
        </iv-timeline>
      </div>
    `,
  }),
};

export const AlternateWithOpposite: Story = {
  args: {
    align: 'alternate',
  },
  render: (args) => ({
    props: { ...args, events: SAMPLE_EVENTS },
    moduleMetadata: {
      imports: timelineImports,
    },
    template: `
      <div class="max-w-xl">
        <iv-timeline [align]="align" [layout]="layout">
          @for (event of events; track event.status) {
            <iv-timeline-item>
              <iv-timeline-opposite>{{ event.at }}</iv-timeline-opposite>
              <iv-timeline-content>
                <div class="font-semibold text-sm">{{ event.status }}</div>
                <div class="text-xs text-muted-foreground">{{ event.detail }}</div>
              </iv-timeline-content>
            </iv-timeline-item>
          }
        </iv-timeline>
      </div>
    `,
  }),
};
