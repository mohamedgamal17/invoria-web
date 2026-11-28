import type { Meta, StoryObj } from '@storybook/angular';
import { Bell, Home, Package, Settings, Users } from 'lucide-angular';
import { IvListItemComponent } from '../list-item';
import { IvListComponent } from './index';

const meta: Meta<IvListComponent> = {
  title: 'UI/IvList',
  component: IvListComponent,
  tags: ['autodocs'],
  argTypes: {
    direction: {
      control: { type: 'select' },
      options: ['vertical', 'horizontal'],
    },
    gap: {
      control: { type: 'select' },
      options: ['none', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
    divide: { control: 'boolean' },
    variant: {
      control: { type: 'select' },
      options: [null, 'default', 'pill', 'underline'],
    },
    styleClass: { control: 'text' },
    ariaLabel: { control: 'text' },
  },
  args: {
    direction: 'vertical',
    gap: 'xs',
    divide: false,
    variant: 'default',
    ariaLabel: 'Navigation',
  },
};

export default meta;
type Story = StoryObj<IvListComponent>;

export const DefaultVertical: Story = {
  render: (args) => ({
    props: {
      ...args,
      homeIcon: Home,
      usersIcon: Users,
      packageIcon: Package,
      bellIcon: Bell,
      settingsIcon: Settings,
    },
    moduleMetadata: {
      imports: [IvListComponent, IvListItemComponent],
    },
    template: `
      <div style="max-width: 280px;">
        <iv-list [direction]="direction" [gap]="gap" [divide]="divide" [variant]="variant" [ariaLabel]="ariaLabel">
          <iv-list-item label="Overview" [icon]="homeIcon" [active]="true" />
          <iv-list-item label="Customers" [icon]="usersIcon" [badge]="24" />
          <iv-list-item label="Products" [icon]="packageIcon" badge="New" />
          <iv-list-item label="Notifications" [icon]="bellIcon" [badge]="3" />
          <iv-list-item label="Settings" [icon]="settingsIcon" [disabled]="true" />
        </iv-list>
      </div>
    `,
  }),
};

export const HorizontalUnderline: Story = {
  args: {
    direction: 'horizontal',
    gap: 'sm',
    variant: 'underline',
  },
  render: (args) => ({
    props: {
      ...args,
      homeIcon: Home,
      usersIcon: Users,
      packageIcon: Package,
      settingsIcon: Settings,
    },
    moduleMetadata: {
      imports: [IvListComponent, IvListItemComponent],
    },
    template: `
      <iv-list [direction]="direction" [gap]="gap" [divide]="divide" [variant]="variant" [ariaLabel]="ariaLabel">
        <iv-list-item label="Overview" [icon]="homeIcon" [active]="true" />
        <iv-list-item label="Customers" [icon]="usersIcon" [badge]="12" />
        <iv-list-item label="Products" [icon]="packageIcon" />
        <iv-list-item label="Settings" [icon]="settingsIcon" [disabled]="true" />
      </iv-list>
    `,
  }),
};

export const PillVariant: Story = {
  args: {
    direction: 'horizontal',
    gap: 'xs',
    variant: 'pill',
  },
  render: (args) => ({
    props: {
      ...args,
      homeIcon: Home,
      usersIcon: Users,
      bellIcon: Bell,
    },
    moduleMetadata: {
      imports: [IvListComponent, IvListItemComponent],
    },
    template: `
      <iv-list [direction]="direction" [gap]="gap" [divide]="divide" [variant]="variant">
        <iv-list-item label="All" [icon]="homeIcon" [active]="true" [badge]="48" />
        <iv-list-item label="Active" [icon]="usersIcon" [badge]="32" />
        <iv-list-item label="Alerts" [icon]="bellIcon" [badge]="5" />
      </iv-list>
    `,
  }),
};

export const DividedVertical: Story = {
  args: {
    direction: 'vertical',
    gap: 'none',
    divide: true,
    variant: 'default',
  },
  render: (args) => ({
    props: {
      ...args,
      homeIcon: Home,
      usersIcon: Users,
      settingsIcon: Settings,
    },
    moduleMetadata: {
      imports: [IvListComponent, IvListItemComponent],
    },
    template: `
      <div style="max-width: 280px;">
        <iv-list [direction]="direction" [gap]="gap" [divide]="divide" [variant]="variant">
          <iv-list-item label="Overview" [icon]="homeIcon" [active]="true" />
          <iv-list-item label="Customers" [icon]="usersIcon" [badge]="8" />
          <iv-list-item label="Settings" [icon]="settingsIcon" />
        </iv-list>
      </div>
    `,
  }),
};

export const DividedHorizontal: Story = {
  args: {
    direction: 'horizontal',
    gap: 'none',
    divide: true,
    variant: 'default',
  },
  render: (args) => ({
    props: { ...args },
    moduleMetadata: {
      imports: [IvListComponent, IvListItemComponent],
    },
    template: `
      <iv-list [direction]="direction" [gap]="gap" [divide]="divide" [variant]="variant">
        <iv-list-item label="Day" [active]="true" />
        <iv-list-item label="Week" />
        <iv-list-item label="Month" />
        <iv-list-item label="Year" [disabled]="true" />
      </iv-list>
    `,
  }),
};

export const DividedWithGapVertical: Story = {
  args: {
    direction: 'vertical',
    gap: 'md',
    divide: true,
    variant: 'default',
  },
  render: (args) => ({
    props: {
      ...args,
      homeIcon: Home,
      usersIcon: Users,
      settingsIcon: Settings,
    },
    moduleMetadata: {
      imports: [IvListComponent, IvListItemComponent],
    },
    template: `
      <div style="max-width: 280px;">
        <iv-list [direction]="direction" [gap]="gap" [divide]="divide" [variant]="variant">
          <iv-list-item label="Overview" [icon]="homeIcon" [active]="true" />
          <iv-list-item label="Customers" [icon]="usersIcon" [badge]="8" />
          <iv-list-item label="Settings" [icon]="settingsIcon" />
        </iv-list>
      </div>
    `,
  }),
};

export const DividedWithGapHorizontal: Story = {
  args: {
    direction: 'horizontal',
    gap: 'md',
    divide: true,
    variant: 'default',
  },
  render: (args) => ({
    props: { ...args },
    moduleMetadata: {
      imports: [IvListComponent, IvListItemComponent],
    },
    template: `
      <iv-list [direction]="direction" [gap]="gap" [divide]="divide" [variant]="variant">
        <iv-list-item label="Day" [active]="true" />
        <iv-list-item label="Week" />
        <iv-list-item label="Month" />
        <iv-list-item label="Year" [disabled]="true" />
      </iv-list>
    `,
  }),
};
