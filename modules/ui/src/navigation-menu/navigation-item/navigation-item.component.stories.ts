import { provideRouter } from '@angular/router';
import { applicationConfig, type Meta, type StoryObj } from '@storybook/angular';
import { Bell, ExternalLink, Folder, Home, LucideAngularModule, Package, Settings } from 'lucide-angular';
import {
  IvNavigationItemBadgeComponent,
  IvNavigationItemComponent,
  IvNavigationItemIconComponent,
  IvNavigationItemLabelComponent,
} from '../index';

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
    active: { control: 'boolean' },
    disabled: { control: 'boolean' },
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
    active: false,
    disabled: false,
    variant: 'default',
  },
};

export default meta;
type Story = StoryObj<IvNavigationItemComponent>;

const navItemImports = [
  LucideAngularModule,
  IvNavigationItemComponent,
  IvNavigationItemIconComponent,
  IvNavigationItemLabelComponent,
  IvNavigationItemBadgeComponent,
];

export const Default: Story = {
  render: (args) => ({
    props: { ...args, homeIcon: Home },
    moduleMetadata: { imports: navItemImports },
    template: `
      <div style="max-width: 260px;">
        <iv-navigation-item [active]="active" [disabled]="disabled" [variant]="variant">
          <iv-navigation-item-icon><lucide-icon [img]="homeIcon" [size]="16" /></iv-navigation-item-icon>
          <iv-navigation-item-label>Dashboard</iv-navigation-item-label>
        </iv-navigation-item>
      </div>
    `,
  }),
};

export const ActiveWithIconAndBadge: Story = {
  args: {
    active: true,
  },
  render: (args) => ({
    props: { ...args, bellIcon: Bell },
    moduleMetadata: { imports: navItemImports },
    template: `
      <div style="max-width: 260px;">
        <iv-navigation-item [active]="active" [disabled]="disabled" [variant]="variant">
          <iv-navigation-item-icon><lucide-icon [img]="bellIcon" [size]="16" /></iv-navigation-item-icon>
          <iv-navigation-item-label>Notifications</iv-navigation-item-label>
          <iv-navigation-item-badge>12</iv-navigation-item-badge>
        </iv-navigation-item>
      </div>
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
    moduleMetadata: { imports: navItemImports },
    template: `
      <div style="max-width: 260px;">
        <iv-navigation-item [active]="active" [disabled]="disabled" [variant]="variant">
          <iv-navigation-item-icon><lucide-icon [img]="homeIcon" [size]="16" /></iv-navigation-item-icon>
          <iv-navigation-item-label>Overview</iv-navigation-item-label>
          <iv-navigation-item-badge>New</iv-navigation-item-badge>
        </iv-navigation-item>
      </div>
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
    moduleMetadata: { imports: navItemImports },
    template: `
      <div style="max-width: 260px;">
        <iv-navigation-item [active]="active" [disabled]="disabled" [variant]="variant">
          <iv-navigation-item-icon><lucide-icon [img]="settingsIcon" [size]="16" /></iv-navigation-item-icon>
          <iv-navigation-item-label>Settings</iv-navigation-item-label>
        </iv-navigation-item>
      </div>
    `,
  }),
};

export const RouterLinkItem: Story = {
  args: {
    routerLink: '/products',
  },
  render: (args) => ({
    props: { ...args, packageIcon: Package },
    moduleMetadata: { imports: navItemImports },
    template: `
      <div style="max-width: 260px;">
        <iv-navigation-item [routerLink]="routerLink" [active]="active" [disabled]="disabled" [variant]="variant">
          <iv-navigation-item-icon><lucide-icon [img]="packageIcon" [size]="16" /></iv-navigation-item-icon>
          <iv-navigation-item-label>Products</iv-navigation-item-label>
          <iv-navigation-item-badge>48</iv-navigation-item-badge>
        </iv-navigation-item>
      </div>
    `,
  }),
};

export const ExternalHrefItem: Story = {
  args: {
    href: 'https://example.com/docs',
    target: '_blank',
  },
  render: (args) => ({
    props: { ...args, externalIcon: ExternalLink },
    moduleMetadata: { imports: navItemImports },
    template: `
      <div style="max-width: 260px;">
        <iv-navigation-item [href]="href" [target]="target" [active]="active" [disabled]="disabled" [variant]="variant">
          <iv-navigation-item-icon><lucide-icon [img]="externalIcon" [size]="16" /></iv-navigation-item-icon>
          <iv-navigation-item-label>Documentation</iv-navigation-item-label>
        </iv-navigation-item>
      </div>
    `,
  }),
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
      imports: navItemImports,
    },
    template: `
      <div style="max-width: 260px;">
        <iv-navigation-item [expanded]="true">
          <iv-navigation-item-icon><lucide-icon [img]="folderIcon" [size]="16" /></iv-navigation-item-icon>
          <iv-navigation-item-label>Catalog</iv-navigation-item-label>
          <iv-navigation-item [active]="true">
            <iv-navigation-item-icon><lucide-icon [img]="packageIcon" [size]="16" /></iv-navigation-item-icon>
            <iv-navigation-item-label>Products</iv-navigation-item-label>
            <iv-navigation-item-badge>24</iv-navigation-item-badge>
          </iv-navigation-item>
          <iv-navigation-item>
            <iv-navigation-item-icon><lucide-icon [img]="settingsIcon" [size]="16" /></iv-navigation-item-icon>
            <iv-navigation-item-label>Categories</iv-navigation-item-label>
          </iv-navigation-item>
        </iv-navigation-item>
      </div>
    `,
  }),
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
  render: (args) => ({
    props: { ...args, settingsIcon: Settings },
    moduleMetadata: { imports: navItemImports },
    template: `
      <div style="max-width: 260px;">
        <iv-navigation-item [active]="active" [disabled]="disabled" [variant]="variant">
          <iv-navigation-item-icon><lucide-icon [img]="settingsIcon" [size]="16" /></iv-navigation-item-icon>
          <iv-navigation-item-label>Restricted Area</iv-navigation-item-label>
          <iv-navigation-item-badge>Locked</iv-navigation-item-badge>
        </iv-navigation-item>
      </div>
    `,
  }),
};
