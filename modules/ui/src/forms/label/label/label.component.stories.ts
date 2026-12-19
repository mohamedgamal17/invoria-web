import type { Meta, StoryObj } from '@storybook/angular';
import { Info, Mail, User, LucideAngularModule } from 'lucide-angular';
import {
  IvLabelComponent,
  IvLabelIconComponent,
  IvLabelTextComponent,
} from '../index';

const meta: Meta<IvLabelComponent> = {
  title: 'UI/Forms/IvLabel',
  component: IvLabelComponent,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
    },
    htmlFor: { control: 'text' },
    required: { control: 'boolean' },
    disabled: { control: 'boolean' },
    styleClass: { control: 'text' },
  },
  args: {
    size: 'md',
    htmlFor: 'sample-input',
    required: false,
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<IvLabelComponent>;

const labelImports = [LucideAngularModule, IvLabelComponent, IvLabelIconComponent, IvLabelTextComponent];

export const Default: Story = {
  render: (args) => ({
    props: args,
    moduleMetadata: { imports: labelImports },
    template: `
      <iv-label
        [size]="size"
        [htmlFor]="htmlFor"
        [required]="required"
        [disabled]="disabled"
        [styleClass]="styleClass"
      >
        <iv-label-text>Email Address</iv-label-text>
      </iv-label>
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    moduleMetadata: { imports: labelImports },
    template: `
      <div class="flex flex-col gap-3">
        <iv-label size="xs"><iv-label-text>Extra Small (xs)</iv-label-text></iv-label>
        <iv-label size="sm"><iv-label-text>Small (sm)</iv-label-text></iv-label>
        <iv-label size="md"><iv-label-text>Medium (md)</iv-label-text></iv-label>
        <iv-label size="lg"><iv-label-text>Large (lg)</iv-label-text></iv-label>
        <iv-label size="xl"><iv-label-text>Extra Large (xl)</iv-label-text></iv-label>
      </div>
    `,
  }),
};

export const WithIcon: Story = {
  render: () => ({
    props: {
      mailIcon: Mail,
      infoIcon: Info,
      userIcon: User,
    },
    moduleMetadata: { imports: labelImports },
    template: `
      <div class="flex flex-col gap-3">
        <iv-label>
          <iv-label-icon><lucide-icon [img]="mailIcon" [size]="14" /></iv-label-icon>
          <iv-label-text>Email (start icon)</iv-label-text>
        </iv-label>
        <iv-label>
          <iv-label-text>API Key (end icon)</iv-label-text>
          <iv-label-icon><lucide-icon [img]="infoIcon" [size]="14" /></iv-label-icon>
        </iv-label>
        <iv-label [required]="true">
          <iv-label-icon><lucide-icon [img]="userIcon" [size]="14" /></iv-label-icon>
          <iv-label-text>Username (required + icon)</iv-label-text>
        </iv-label>
      </div>
    `,
  }),
};

export const RequiredAndDisabled: Story = {
  render: () => ({
    moduleMetadata: { imports: labelImports },
    template: `
      <div class="flex flex-col gap-3">
        <iv-label [required]="true"><iv-label-text>Required Field</iv-label-text></iv-label>
        <iv-label [disabled]="true"><iv-label-text>Disabled Field</iv-label-text></iv-label>
        <iv-label [required]="true" [disabled]="true">
          <iv-label-text>Required & Disabled</iv-label-text>
        </iv-label>
      </div>
    `,
  }),
};

export const ProjectedContent: Story = {
  render: () => ({
    moduleMetadata: { imports: labelImports },
    template: `
      <iv-label htmlFor="projected-email" [required]="true">
        <span>Projected <strong>HTML</strong> Label</span>
      </iv-label>
    `,
  }),
};
