import type { Meta, StoryObj } from '@storybook/angular';
import { Bell, Home, LucideAngularModule, Settings } from 'lucide-angular';
import {
  IvListItemBadgeComponent,
  IvListItemComponent,
  IvListItemIconComponent,
  IvListItemLabelComponent,
} from '../index';

const meta: Meta<IvListItemComponent> = {
  title: 'UI/IvListItem',
  component: IvListItemComponent,
  tags: ['autodocs'],
  argTypes: {
    active: { control: 'boolean' },
    disabled: { control: 'boolean' },
    variant: {
      control: { type: 'select' },
      options: ['default', 'pill', 'underline'],
    },
    styleClass: { control: 'text' },
    ariaLabel: { control: 'text' },
    click: { action: 'clicked' },
  },
  args: {
    active: false,
    disabled: false,
    variant: 'default',
  },
};

export default meta;
type Story = StoryObj<IvListItemComponent>;

const slotImports = [
  LucideAngularModule,
  IvListItemComponent,
  IvListItemIconComponent,
  IvListItemLabelComponent,
  IvListItemBadgeComponent,
];

export const Default: Story = {
  render: (args) => ({
    props: args,
    moduleMetadata: { imports: slotImports },
    template: `
      <iv-list-item [active]="active" [disabled]="disabled" [variant]="variant">
        <iv-list-item-label>Dashboard</iv-list-item-label>
      </iv-list-item>
    `,
  }),
};

export const ActiveWithIconAndBadge: Story = {
  args: {
    active: true,
    variant: 'default',
  },
  render: (args) => ({
    props: { ...args, bellIcon: Bell },
    moduleMetadata: { imports: slotImports },
    template: `
      <iv-list-item [active]="active" [disabled]="disabled" [variant]="variant">
        <iv-list-item-icon><lucide-icon [img]="bellIcon" [size]="16" /></iv-list-item-icon>
        <iv-list-item-label>Notifications</iv-list-item-label>
        <iv-list-item-badge>12</iv-list-item-badge>
      </iv-list-item>
    `,
  }),
};

export const PillActive: Story = {
  args: {
    active: true,
    variant: 'pill',
  },
  render: (args) => ({
    props: { ...args, homeIcon: Home },
    moduleMetadata: { imports: slotImports },
    template: `
      <iv-list-item [active]="active" [disabled]="disabled" [variant]="variant">
        <iv-list-item-icon><lucide-icon [img]="homeIcon" [size]="16" /></iv-list-item-icon>
        <iv-list-item-label>Overview</iv-list-item-label>
        <iv-list-item-badge>New</iv-list-item-badge>
      </iv-list-item>
    `,
  }),
};

export const UnderlineActive: Story = {
  args: {
    active: true,
    variant: 'underline',
  },
  render: (args) => ({
    props: { ...args, settingsIcon: Settings },
    moduleMetadata: { imports: slotImports },
    template: `
      <iv-list-item [active]="active" [disabled]="disabled" [variant]="variant">
        <iv-list-item-icon><lucide-icon [img]="settingsIcon" [size]="16" /></iv-list-item-icon>
        <iv-list-item-label>Settings</iv-list-item-label>
      </iv-list-item>
    `,
  }),
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render: (args) => ({
    props: { ...args, settingsIcon: Settings },
    moduleMetadata: { imports: slotImports },
    template: `
      <iv-list-item [active]="active" [disabled]="disabled" [variant]="variant">
        <iv-list-item-icon><lucide-icon [img]="settingsIcon" [size]="16" /></iv-list-item-icon>
        <iv-list-item-label>Disabled Item</iv-list-item-label>
        <iv-list-item-badge>0</iv-list-item-badge>
      </iv-list-item>
    `,
  }),
};
