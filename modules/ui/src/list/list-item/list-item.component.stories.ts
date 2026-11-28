import type { Meta, StoryObj } from '@storybook/angular';
import { Bell, Home, Settings } from 'lucide-angular';
import { IvListItemComponent } from './index';

const meta: Meta<IvListItemComponent> = {
  title: 'UI/IvListItem',
  component: IvListItemComponent,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    active: { control: 'boolean' },
    disabled: { control: 'boolean' },
    badge: { control: 'text' },
    variant: {
      control: { type: 'select' },
      options: ['default', 'pill', 'underline'],
    },
    styleClass: { control: 'text' },
    ariaLabel: { control: 'text' },
    itemClick: { action: 'itemClicked' },
  },
  args: {
    label: 'Dashboard',
    active: false,
    disabled: false,
    badge: null,
    variant: 'default',
  },
};

export default meta;
type Story = StoryObj<IvListItemComponent>;

export const Default: Story = {};

export const ActiveWithIconAndBadge: Story = {
  args: {
    label: 'Notifications',
    icon: Bell,
    active: true,
    badge: 12,
    variant: 'default',
  },
};

export const PillActive: Story = {
  args: {
    label: 'Overview',
    icon: Home,
    active: true,
    badge: 'New',
    variant: 'pill',
  },
};

export const UnderlineActive: Story = {
  args: {
    label: 'Settings',
    icon: Settings,
    active: true,
    variant: 'underline',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Item',
    icon: Settings,
    disabled: true,
    badge: 0,
  },
};
