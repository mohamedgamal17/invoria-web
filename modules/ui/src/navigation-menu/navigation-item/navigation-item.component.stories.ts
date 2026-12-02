import { provideRouter } from '@angular/router';
import { applicationConfig, type Meta, type StoryObj } from '@storybook/angular';
import { Bell, ExternalLink, Folder, Home, Package, Settings } from 'lucide-angular';
import { IvNavigationItemComponent } from './index';

const meta: Meta<IvNavigationItemComponent> = {
  title: 'UI/IvNavigationItem',
  component: IvNavigationItemComponent,
  tags: ['autodocs'],
  decorators: [
    applicationConfig({
      providers: [provideRouter([])],
    }),
  ],
  argTypes: {
    label: { control: 'text' },
    active: { control: 'boolean' },
    disabled: { control: 'boolean' },
    badge: { control: 'text' },
    variant: {
      control: { type: 'select' },
      options: ['default', 'pill', 'underline'],
    },
    routerLink: { control: 'text' },
    href: { control: 'text' },
    expanded: { control: 'boolean' },
    click: { action: 'clicked' },
    itemSelect: { action: 'selected' },
  },
  args: {
    label: 'Dashboard',
    icon: Home,
    active: false,
    disabled: false,
    badge: null,
    variant: 'default',
  },
};

export default meta;
type Story = StoryObj<IvNavigationItemComponent>;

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

export const RouterLinkItem: Story = {
  args: {
    label: 'Products',
    icon: Package,
    routerLink: '/products',
    badge: 48,
  },
};

export const ExternalHrefItem: Story = {
  args: {
    label: 'Documentation',
    icon: ExternalLink,
    href: 'https://example.com/docs',
    target: '_blank',
  },
};

export const WithSubmenu: Story = {
  render: (storyArgs) => ({
    props: {
      ...storyArgs,
      folderIcon: Folder,
      packageIcon: Package,
      settingsIcon: Settings,
    },
    moduleMetadata: {
      imports: [IvNavigationItemComponent],
    },
    template: `
      <div style="max-width: 260px;">
        <iv-navigation-item label="Catalog" [icon]="folderIcon" [expanded]="true">
          <iv-navigation-item label="Products" [icon]="packageIcon" [active]="true" [badge]="24" />
          <iv-navigation-item label="Categories" [icon]="settingsIcon" />
        </iv-navigation-item>
      </div>
    `,
  }),
};

export const Disabled: Story = {
  args: {
    label: 'Restricted Area',
    icon: Settings,
    disabled: true,
    badge: 'Locked',
  },
};
