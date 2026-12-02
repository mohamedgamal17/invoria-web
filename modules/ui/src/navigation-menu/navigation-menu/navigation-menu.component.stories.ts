import { provideRouter } from '@angular/router';
import { applicationConfig, type Meta, type StoryObj } from '@storybook/angular';
import {
  BarChart3,
  Bell,
  FileText,
  Folder,
  Home,
  LayoutDashboard,
  Package,
  Settings,
  ShoppingCart,
  Users,
} from 'lucide-angular';
import { IvSidebarComponent, IvSidebarSectionComponent } from '../../sidebar';
import { IvNavigationItemComponent } from '../navigation-item';
import { IvNavigationMenuComponent, type IvNavigationItem } from './index';

const NAVBAR_ITEMS: IvNavigationItem[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard, active: true },
  {
    id: 'operations',
    label: 'Operations',
    icon: ShoppingCart,
    items: [
      { id: 'orders', label: 'Orders', icon: FileText, badge: 14 },
      { id: 'customers', label: 'Customers', icon: Users },
      { id: 'products', label: 'Products', icon: Package },
    ],
  },
  {
    id: 'reports',
    label: 'Reports',
    icon: BarChart3,
    items: [
      { id: 'sales-report', label: 'Sales Report' },
      { id: 'profit-report', label: 'Profit Report' },
    ],
  },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const SIDEBAR_ITEMS: IvNavigationItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: Home, active: true },
  { id: 'notifications', label: 'Notifications', icon: Bell, badge: 5 },
  { id: 'sep-1', label: '', separator: true },
  {
    id: 'group-workspace',
    label: 'Workspace',
    isGroup: true,
    items: [
      {
        id: 'catalog',
        label: 'Catalog',
        icon: Folder,
        expanded: true,
        items: [
          { id: 'products', label: 'Products', icon: Package, badge: 24 },
          { id: 'categories', label: 'Categories', icon: FileText },
        ],
      },
      {
        id: 'analytics',
        label: 'Analytics',
        icon: BarChart3,
        items: [
          { id: 'sales', label: 'Sales', icon: FileText },
          { id: 'profit', label: 'Profit', icon: FileText },
        ],
      },
    ],
  },
];

const meta: Meta<IvNavigationMenuComponent> = {
  title: 'UI/IvNavigationMenu',
  component: IvNavigationMenuComponent,
  tags: ['autodocs'],
  decorators: [
    applicationConfig({
      providers: [provideRouter([])],
    }),
  ],
  argTypes: {
    orientation: {
      control: { type: 'select' },
      options: ['horizontal', 'vertical'],
    },
    gap: {
      control: { type: 'select' },
      options: ['none', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
    variant: {
      control: { type: 'select' },
      options: ['default', 'pill', 'underline'],
    },
    collapsed: { control: 'boolean' },
    accordion: { control: 'boolean' },
    submenuTrigger: {
      control: { type: 'select' },
      options: ['click', 'hover'],
    },
    responsiveMode: {
      control: { type: 'select' },
      options: ['none', 'popover', 'drawer', 'vertical'],
    },
    itemSelect: { action: 'itemSelect' },
  },
  args: {
    orientation: 'horizontal',
    gap: 'xs',
    variant: 'default',
    collapsed: false,
    accordion: false,
    submenuTrigger: 'click',
    responsiveMode: 'none',
    ariaLabel: 'Primary navigation',
  },
};

export default meta;
type Story = StoryObj<IvNavigationMenuComponent>;

export const HorizontalNavbar: Story = {
  args: {
    orientation: 'horizontal',
    items: NAVBAR_ITEMS,
    responsiveMode: 'popover',
  },
  render: (storyArgs) => ({
    props: { ...storyArgs },
    moduleMetadata: {
      imports: [IvNavigationMenuComponent],
    },
    template: `
      <header style="display: flex; align-items: center; justify-content: space-between; padding: 0.75rem 1rem; border: 1px solid var(--iv-color-border); border-radius: var(--iv-radius-md); background: var(--iv-color-surface);">
        <span style="font-weight: 700;">Invoria</span>
        <iv-navigation-menu
          [items]="items"
          [orientation]="orientation"
          [gap]="gap"
          [variant]="variant"
          [submenuTrigger]="submenuTrigger"
          [responsiveMode]="responsiveMode"
          [ariaLabel]="ariaLabel"
          (itemSelect)="itemSelect($event)"
        />
      </header>
    `,
  }),
};

export const DeclarativeNavbarWithDropdowns: Story = {
  args: {
    orientation: 'horizontal',
    variant: 'underline',
    submenuTrigger: 'hover',
  },
  render: (storyArgs) => ({
    props: {
      ...storyArgs,
      homeIcon: Home,
      usersIcon: Users,
      packageIcon: Package,
      folderIcon: Folder,
      settingsIcon: Settings,
    },
    moduleMetadata: {
      imports: [IvNavigationMenuComponent, IvNavigationItemComponent],
    },
    template: `
      <div style="padding: 0.75rem 1rem; border-bottom: 1px solid var(--iv-color-border); background: var(--iv-color-surface);">
        <iv-navigation-menu
          [orientation]="orientation"
          [gap]="gap"
          [variant]="variant"
          [submenuTrigger]="submenuTrigger"
          [ariaLabel]="ariaLabel"
        >
          <iv-navigation-item label="Home" [icon]="homeIcon" [active]="true" />
          <iv-navigation-item label="Catalog" [icon]="folderIcon">
            <iv-navigation-item label="Products" [icon]="packageIcon" [badge]="24" />
            <iv-navigation-item label="Customers" [icon]="usersIcon" />
          </iv-navigation-item>
          <iv-navigation-item label="Settings" [icon]="settingsIcon" />
        </iv-navigation-menu>
      </div>
    `,
  }),
};

export const VerticalSidebarAccordion: Story = {
  args: {
    orientation: 'vertical',
    accordion: true,
    items: SIDEBAR_ITEMS,
  },
  render: (storyArgs) => ({
    props: { ...storyArgs },
    moduleMetadata: {
      imports: [IvNavigationMenuComponent],
    },
    template: `
      <div style="max-width: 260px; padding: 0.75rem; border: 1px solid var(--iv-color-border); border-radius: var(--iv-radius-md); background: var(--iv-color-surface);">
        <iv-navigation-menu
          [items]="items"
          [orientation]="orientation"
          [gap]="gap"
          [variant]="variant"
          [accordion]="accordion"
          [collapsed]="collapsed"
          [ariaLabel]="ariaLabel"
          (itemSelect)="itemSelect($event)"
        />
      </div>
    `,
  }),
};

export const CollapsedSidebarRail: Story = {
  args: {
    orientation: 'vertical',
    items: SIDEBAR_ITEMS,
  },
  render: (storyArgs) => ({
    props: { ...storyArgs },
    moduleMetadata: {
      imports: [IvSidebarComponent, IvSidebarSectionComponent, IvNavigationMenuComponent],
    },
    template: `
      <div style="height: 460px; display: flex; border: 1px solid var(--iv-color-border);">
        <iv-sidebar mode="collapsed" [collapsed]="true">
          <div ivSidebarHeader style="font-weight: 700;">I</div>
          <iv-navigation-menu
            [items]="items"
            [orientation]="orientation"
            [gap]="gap"
            [variant]="variant"
            (itemSelect)="itemSelect($event)"
          />
        </iv-sidebar>
        <main style="flex: 1; padding: 1.5rem;">
          Click Catalog or Analytics icons in the rail to open anchored flyout menus.
        </main>
      </div>
    `,
  }),
};

export const ResponsiveDrawerNavbar: Story = {
  args: {
    orientation: 'horizontal',
    variant: 'pill',
    items: NAVBAR_ITEMS,
    responsiveMode: 'drawer',
    responsiveBreakpoint: '(min-width: 0px)',
    mobileTriggerLabel: 'Navigation',
  },
  render: (storyArgs) => ({
    props: { ...storyArgs },
    moduleMetadata: {
      imports: [IvNavigationMenuComponent],
    },
    template: `
      <div style="padding: 0.75rem 1rem; border: 1px solid var(--iv-color-border); border-radius: var(--iv-radius-md);">
        <iv-navigation-menu
          [items]="items"
          [orientation]="orientation"
          [variant]="variant"
          [responsiveMode]="responsiveMode"
          [responsiveBreakpoint]="responsiveBreakpoint"
          [mobileTriggerLabel]="mobileTriggerLabel"
          (itemSelect)="itemSelect($event)"
        />
      </div>
    `,
  }),
};

export const EmptyState: Story = {
  args: {
    orientation: 'horizontal',
    items: [],
  },
};
