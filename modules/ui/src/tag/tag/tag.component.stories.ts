import type { Meta, StoryObj } from '@storybook/angular';
import { AlertTriangle, Check, Clock, Info, LucideAngularModule, Tag } from 'lucide-angular';
import { IV_TAG_COMPONENTS, IvTagComponent } from '../index';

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
    removable: { control: 'boolean' },
  },
  args: {
    tone: 'success',
    variant: 'subtle',
    size: 'sm',
    rounded: 'md',
    removable: false,
  },
};

export default meta;
type Story = StoryObj<IvTagComponent>;

export const Default: Story = {
  render: (args) => ({
    props: args,
    moduleMetadata: { imports: [...IV_TAG_COMPONENTS] },
    template: `
      <iv-tag [tone]="tone" [variant]="variant" [size]="size" [rounded]="rounded" [removable]="removable">
        <iv-tag-dot /> In Stock
      </iv-tag>
    `,
  }),
};

export const TonesAndVariants: Story = {
  render: () => ({
    props: { checkIcon: Check, clockIcon: Clock, warnIcon: AlertTriangle, infoIcon: Info },
    moduleMetadata: { imports: [...IV_TAG_COMPONENTS, LucideAngularModule] },
    template: `
      <div class="flex flex-col gap-4">
        <div class="flex flex-wrap items-center gap-2">
          <iv-tag tone="neutral" variant="subtle">Neutral</iv-tag>
          <iv-tag tone="primary" variant="subtle">Primary</iv-tag>
          <iv-tag tone="success" variant="subtle"><iv-tag-dot /> Success</iv-tag>
          <iv-tag tone="warning" variant="subtle"><lucide-icon [img]="clockIcon" [size]="12" /> Warning</iv-tag>
          <iv-tag tone="danger" variant="subtle"><lucide-icon [img]="warnIcon" [size]="12" /> Danger</iv-tag>
          <iv-tag tone="info" variant="subtle"><lucide-icon [img]="infoIcon" [size]="12" /> Info</iv-tag>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <iv-tag tone="neutral" variant="solid">Neutral</iv-tag>
          <iv-tag tone="primary" variant="solid">Primary</iv-tag>
          <iv-tag tone="success" variant="solid"><lucide-icon [img]="checkIcon" [size]="12" /> Success</iv-tag>
          <iv-tag tone="warning" variant="solid">Warning</iv-tag>
          <iv-tag tone="danger" variant="solid">Danger</iv-tag>
          <iv-tag tone="info" variant="solid">Info</iv-tag>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <iv-tag tone="neutral" variant="outline" rounded="pill">Neutral</iv-tag>
          <iv-tag tone="primary" variant="outline" rounded="pill">Primary</iv-tag>
          <iv-tag tone="success" variant="outline" rounded="pill"><iv-tag-dot /> Success</iv-tag>
          <iv-tag tone="warning" variant="outline" rounded="pill">Warning</iv-tag>
          <iv-tag tone="danger" variant="outline" rounded="pill">Danger</iv-tag>
          <iv-tag tone="info" variant="outline" rounded="pill">Info</iv-tag>
        </div>
      </div>
    `,
  }),
};

export const SizesAndRemovable: Story = {
  render: () => ({
    props: { tagIcon: Tag },
    moduleMetadata: { imports: [...IV_TAG_COMPONENTS, LucideAngularModule] },
    template: `
      <div class="flex flex-wrap items-center gap-3">
        <iv-tag size="xs" tone="primary">Extra Small</iv-tag>
        <iv-tag size="sm" tone="primary"><lucide-icon [img]="tagIcon" [size]="12" /> Small</iv-tag>
        <iv-tag size="md" tone="primary" rounded="pill" [removable]="true">Medium</iv-tag>
      </div>
    `,
  }),
};
