import type { Meta, StoryObj } from '@storybook/angular';
import { AlertTriangle, Check, Clock, Info, Tag } from 'lucide-angular';
import { IvTagComponent } from './tag.component';

const meta: Meta<IvTagComponent> = {
  title: 'UI/Tag',
  component: IvTagComponent,
  tags: ['autodocs'],
  argTypes: {
    tone: {
      control: { type: 'select' },
      options: ['neutral', 'primary', 'success', 'warning', 'danger', 'info'],
    },
    variant: {
      control: { type: 'select' },
      options: ['subtle', 'solid', 'outline'],
    },
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md'],
    },
    rounded: {
      control: { type: 'select' },
      options: ['md', 'pill'],
    },
    dot: { control: 'boolean' },
    removable: { control: 'boolean' },
    value: { control: 'text' },
  },
  args: {
    value: 'In Stock',
    tone: 'success',
    variant: 'subtle',
    size: 'sm',
    rounded: 'md',
    dot: false,
    removable: false,
  },
};

export default meta;
type Story = StoryObj<IvTagComponent>;

export const Default: Story = {};

export const TonesAndVariants: Story = {
  render: () => ({
    props: { checkIcon: Check, clockIcon: Clock, warnIcon: AlertTriangle, infoIcon: Info },
    template: `
      <div class="flex flex-col gap-4">
        <div class="flex flex-wrap items-center gap-2">
          <iv-tag value="Neutral" tone="neutral" variant="subtle" />
          <iv-tag value="Primary" tone="primary" variant="subtle" />
          <iv-tag value="Success" tone="success" variant="subtle" [dot]="true" />
          <iv-tag value="Warning" tone="warning" variant="subtle" [icon]="clockIcon" />
          <iv-tag value="Danger" tone="danger" variant="subtle" [icon]="warnIcon" />
          <iv-tag value="Info" tone="info" variant="subtle" [icon]="infoIcon" />
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <iv-tag value="Neutral" tone="neutral" variant="solid" />
          <iv-tag value="Primary" tone="primary" variant="solid" />
          <iv-tag value="Success" tone="success" variant="solid" [icon]="checkIcon" />
          <iv-tag value="Warning" tone="warning" variant="solid" />
          <iv-tag value="Danger" tone="danger" variant="solid" />
          <iv-tag value="Info" tone="info" variant="solid" />
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <iv-tag value="Neutral" tone="neutral" variant="outline" rounded="pill" />
          <iv-tag value="Primary" tone="primary" variant="outline" rounded="pill" />
          <iv-tag value="Success" tone="success" variant="outline" rounded="pill" [dot]="true" />
          <iv-tag value="Warning" tone="warning" variant="outline" rounded="pill" />
          <iv-tag value="Danger" tone="danger" variant="outline" rounded="pill" />
          <iv-tag value="Info" tone="info" variant="outline" rounded="pill" />
        </div>
      </div>
    `,
  }),
};

export const SizesAndRemovable: Story = {
  render: () => ({
    props: { tagIcon: Tag },
    template: `
      <div class="flex flex-wrap items-center gap-3">
        <iv-tag value="Extra Small" size="xs" tone="primary" />
        <iv-tag value="Small" size="sm" tone="primary" [icon]="tagIcon" />
        <iv-tag value="Medium" size="md" tone="primary" rounded="pill" [removable]="true" />
      </div>
    `,
  }),
};
