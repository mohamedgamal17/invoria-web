import type { Meta, StoryObj } from '@storybook/angular';
import { IvTagComponent } from '../tag';
import { IvTimelineComponent } from './timeline.component';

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
    items: SAMPLE_EVENTS,
    align: 'left',
    layout: 'vertical',
  },
};

export default meta;
type Story = StoryObj<IvTimelineComponent>;

export const Default: Story = {
  render: (args) => ({
    props: args,
    moduleMetadata: {
      imports: [IvTagComponent],
    },
    template: `
      <div class="max-w-lg">
        <iv-timeline [items]="items" [align]="align" [layout]="layout">
          <ng-template #marker let-event>
            <iv-tag [value]="event.status" [tone]="event.tone" size="xs" />
          </ng-template>
          <ng-template #content let-event>
            <div class="space-y-1">
              <div class="text-xs text-muted-foreground">{{ event.at }}</div>
              <div class="text-sm font-medium">{{ event.detail }}</div>
            </div>
          </ng-template>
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
    props: args,
    template: `
      <div class="max-w-xl">
        <iv-timeline [items]="items" [align]="align">
          <ng-template #opposite let-event>{{ event.at }}</ng-template>
          <ng-template #content let-event>
            <div class="font-semibold text-sm">{{ event.status }}</div>
            <div class="text-xs text-muted-foreground">{{ event.detail }}</div>
          </ng-template>
        </iv-timeline>
      </div>
    `,
  }),
};
