import { provideRouter } from '@angular/router';
import {
  applicationConfig,
  moduleMetadata,
  type Meta,
  type StoryObj,
} from '@storybook/angular';
import {
  BarChart3,
  Bell,
  FileText,
  Folder,
  Home,
  LayoutDashboard,
  LucideAngularModule,
  Package,
  Settings,
  ShoppingCart,
  Users,
} from 'lucide-angular';
import {
  IvSidebarComponent,
  IvSidebarSectionComponent,
  IvSidebarSectionLabelComponent,
} from '../../sidebar';
import {
  IvNavigationGroupComponent,
  IvNavigationGroupLabelComponent,
  IvNavigationItemBadgeComponent,
  IvNavigationItemComponent,
  IvNavigationItemIconComponent,
  IvNavigationItemLabelComponent,
  IvNavigationMenuComponent,
  IvNavigationSeparatorComponent,
} from '../index';

const meta: Meta<IvNavigationMenuComponent> = {
  title: 'UI/IvNavigationMenu',
  component: IvNavigationMenuComponent,
  tags: ['autodocs'],
  decorators: [
    applicationConfig({
      providers: [provideRouter([])],
    }),
    moduleMetadata({
      imports: [
        LucideAngularModule,
        IvNavigationMenuComponent,
        IvNavigationItemComponent,
        IvNavigationItemIconComponent,
        IvNavigationItemLabelComponent,
        IvNavigationItemBadgeComponent,
        IvNavigationGroupComponent,
        IvNavigationGroupLabelComponent,
        IvNavigationSeparatorComponent,
        IvSidebarComponent,
        IvSidebarSectionComponent,
        IvSidebarSectionLabelComponent,
      ],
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
    responsiveMode: 'popover',
  },
  render: (storyArgs) => ({
    props: {
      ...storyArgs,
      dashboardIcon: LayoutDashboard,
      cartIcon: ShoppingCart,
      fileIcon: FileText,
      usersIcon: Users,
      packageIcon: Package,
      chartIcon: BarChart3,
      settingsIcon: Settings,
    },
    template: `
      <header style="display: flex; align-items: center; justify-content: space-between; padding: 0.75rem 1rem; border: 1px solid var(--iv-color-border); border-radius: var(--iv-radius-md); background: var(--iv-color-surface);">
        <span style="font-weight: 700;">Invoria</span>
        <iv-navigation-menu
          [orientation]="orientation"
          [gap]="gap"
          [variant]="variant"
          [submenuTrigger]="submenuTrigger"
          [responsiveMode]="responsiveMode"
          [ariaLabel]="ariaLabel"
          (itemSelect)="itemSelect($event)"
        >
          <iv-navigation-item [active]="true">
            <iv-navigation-item-icon><lucide-icon [img]="dashboardIcon" [size]="16" /></iv-navigation-item-icon>
            <iv-navigation-item-label>Overview</iv-navigation-item-label>
          </iv-navigation-item>
          <iv-navigation-item>
            <iv-navigation-item-icon><lucide-icon [img]="cartIcon" [size]="16" /></iv-navigation-item-icon>
            <iv-navigation-item-label>Operations</iv-navigation-item-label>
            <iv-navigation-item>
              <iv-navigation-item-icon><lucide-icon [img]="fileIcon" [size]="16" /></iv-navigation-item-icon>
              <iv-navigation-item-label>Orders</iv-navigation-item-label>
              <iv-navigation-item-badge>14</iv-navigation-item-badge>
            </iv-navigation-item>
            <iv-navigation-item>
              <iv-navigation-item-icon><lucide-icon [img]="usersIcon" [size]="16" /></iv-navigation-item-icon>
              <iv-navigation-item-label>Customers</iv-navigation-item-label>
            </iv-navigation-item>
            <iv-navigation-item>
              <iv-navigation-item-icon><lucide-icon [img]="packageIcon" [size]="16" /></iv-navigation-item-icon>
              <iv-navigation-item-label>Products</iv-navigation-item-label>
            </iv-navigation-item>
          </iv-navigation-item>
          <iv-navigation-item>
            <iv-navigation-item-icon><lucide-icon [img]="chartIcon" [size]="16" /></iv-navigation-item-icon>
            <iv-navigation-item-label>Reports</iv-navigation-item-label>
            <iv-navigation-item>
              <iv-navigation-item-label>Sales Report</iv-navigation-item-label>
            </iv-navigation-item>
            <iv-navigation-item>
              <iv-navigation-item-label>Profit Report</iv-navigation-item-label>
            </iv-navigation-item>
          </iv-navigation-item>
          <iv-navigation-item>
            <iv-navigation-item-icon><lucide-icon [img]="settingsIcon" [size]="16" /></iv-navigation-item-icon>
            <iv-navigation-item-label>Settings</iv-navigation-item-label>
          </iv-navigation-item>
        </iv-navigation-menu>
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
      packageIcon: Package,
      usersIcon: Users,
      folderIcon: Folder,
      settingsIcon: Settings,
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
          <iv-navigation-item [active]="true">
            <iv-navigation-item-icon><lucide-icon [img]="homeIcon" [size]="16" /></iv-navigation-item-icon>
            <iv-navigation-item-label>Home</iv-navigation-item-label>
          </iv-navigation-item>
          <iv-navigation-item>
            <iv-navigation-item-icon><lucide-icon [img]="folderIcon" [size]="16" /></iv-navigation-item-icon>
            <iv-navigation-item-label>Catalog</iv-navigation-item-label>
            <iv-navigation-item>
              <iv-navigation-item-icon><lucide-icon [img]="packageIcon" [size]="16" /></iv-navigation-item-icon>
              <iv-navigation-item-label>Products</iv-navigation-item-label>
              <iv-navigation-item-badge>24</iv-navigation-item-badge>
            </iv-navigation-item>
            <iv-navigation-item>
              <iv-navigation-item-icon><lucide-icon [img]="usersIcon" [size]="16" /></iv-navigation-item-icon>
              <iv-navigation-item-label>Customers</iv-navigation-item-label>
            </iv-navigation-item>
          </iv-navigation-item>
          <iv-navigation-item>
            <iv-navigation-item-icon><lucide-icon [img]="settingsIcon" [size]="16" /></iv-navigation-item-icon>
            <iv-navigation-item-label>Settings</iv-navigation-item-label>
          </iv-navigation-item>
        </iv-navigation-menu>
      </div>
    `,
  }),
};

export const VerticalSidebarAccordion: Story = {
  args: {
    orientation: 'vertical',
    accordion: true,
  },
  render: (storyArgs) => ({
    props: {
      ...storyArgs,
      dashboardIcon: Home,
      bellIcon: Bell,
      folderIcon: Folder,
      packageIcon: Package,
      fileIcon: FileText,
      chartIcon: BarChart3,
    },
    template: `
      <div style="max-width: 260px; padding: 0.75rem; border: 1px solid var(--iv-color-border); border-radius: var(--iv-radius-md); background: var(--iv-color-surface);">
        <iv-navigation-menu
          [orientation]="orientation"
          [gap]="gap"
          [variant]="variant"
          [accordion]="accordion"
          [collapsed]="collapsed"
          [ariaLabel]="ariaLabel"
          (itemSelect)="itemSelect($event)"
        >
          <iv-navigation-item [active]="true">
            <iv-navigation-item-icon><lucide-icon [img]="dashboardIcon" [size]="16" /></iv-navigation-item-icon>
            <iv-navigation-item-label>Dashboard</iv-navigation-item-label>
          </iv-navigation-item>
          <iv-navigation-item>
            <iv-navigation-item-icon><lucide-icon [img]="bellIcon" [size]="16" /></iv-navigation-item-icon>
            <iv-navigation-item-label>Notifications</iv-navigation-item-label>
            <iv-navigation-item-badge>5</iv-navigation-item-badge>
          </iv-navigation-item>
          <iv-navigation-separator />
          <iv-navigation-group>
            <iv-navigation-group-label>Workspace</iv-navigation-group-label>
            <iv-navigation-item [expanded]="true">
              <iv-navigation-item-icon><lucide-icon [img]="folderIcon" [size]="16" /></iv-navigation-item-icon>
              <iv-navigation-item-label>Catalog</iv-navigation-item-label>
              <iv-navigation-item>
                <iv-navigation-item-icon><lucide-icon [img]="packageIcon" [size]="16" /></iv-navigation-item-icon>
                <iv-navigation-item-label>Products</iv-navigation-item-label>
                <iv-navigation-item-badge>24</iv-navigation-item-badge>
              </iv-navigation-item>
              <iv-navigation-item>
                <iv-navigation-item-icon><lucide-icon [img]="fileIcon" [size]="16" /></iv-navigation-item-icon>
                <iv-navigation-item-label>Categories</iv-navigation-item-label>
              </iv-navigation-item>
            </iv-navigation-item>
            <iv-navigation-item>
              <iv-navigation-item-icon><lucide-icon [img]="chartIcon" [size]="16" /></iv-navigation-item-icon>
              <iv-navigation-item-label>Analytics</iv-navigation-item-label>
              <iv-navigation-item>
                <iv-navigation-item-label>Sales</iv-navigation-item-label>
              </iv-navigation-item>
              <iv-navigation-item>
                <iv-navigation-item-label>Profit</iv-navigation-item-label>
              </iv-navigation-item>
            </iv-navigation-item>
          </iv-navigation-group>
        </iv-navigation-menu>
      </div>
    `,
  }),
};

export const CollapsedSidebarRail: Story = {
  args: {
    orientation: 'vertical',
  },
  render: (storyArgs) => ({
    props: {
      ...storyArgs,
      dashboardIcon: Home,
      bellIcon: Bell,
      folderIcon: Folder,
      packageIcon: Package,
      chartIcon: BarChart3,
    },
    template: `
      <div style="height: 460px; display: flex; border: 1px solid var(--iv-color-border);">
        <iv-sidebar mode="collapsed" [collapsed]="true">
          <div ivSidebarHeader style="font-weight: 700;">I</div>
          <iv-sidebar-section>
            <iv-sidebar-section-label>Workspace</iv-sidebar-section-label>
            <iv-navigation-menu
              [orientation]="orientation"
              [gap]="gap"
              [variant]="variant"
              [ariaLabel]="ariaLabel"
              (itemSelect)="itemSelect($event)"
            >
              <iv-navigation-item [active]="true">
                <iv-navigation-item-icon><lucide-icon [img]="dashboardIcon" [size]="16" /></iv-navigation-item-icon>
                <iv-navigation-item-label>Dashboard</iv-navigation-item-label>
              </iv-navigation-item>
              <iv-navigation-item>
                <iv-navigation-item-icon><lucide-icon [img]="bellIcon" [size]="16" /></iv-navigation-item-icon>
                <iv-navigation-item-label>Notifications</iv-navigation-item-label>
                <iv-navigation-item-badge>5</iv-navigation-item-badge>
              </iv-navigation-item>
              <iv-navigation-item>
                <iv-navigation-item-icon><lucide-icon [img]="folderIcon" [size]="16" /></iv-navigation-item-icon>
                <iv-navigation-item-label>Catalog</iv-navigation-item-label>
                <iv-navigation-item>
                  <iv-navigation-item-icon><lucide-icon [img]="packageIcon" [size]="16" /></iv-navigation-item-icon>
                  <iv-navigation-item-label>Products</iv-navigation-item-label>
                </iv-navigation-item>
                <iv-navigation-item>
                  <iv-navigation-item-icon><lucide-icon [img]="chartIcon" [size]="16" /></iv-navigation-item-icon>
                  <iv-navigation-item-label>Analytics</iv-navigation-item-label>
                </iv-navigation-item>
              </iv-navigation-item>
            </iv-navigation-menu>
          </iv-sidebar-section>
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
    responsiveMode: 'drawer',
    responsiveBreakpoint: '(min-width: 0px)',
    mobileMenuAriaLabel: 'Navigation',
  },
  render: (storyArgs) => ({
    props: {
      ...storyArgs,
      dashboardIcon: LayoutDashboard,
      cartIcon: ShoppingCart,
      fileIcon: FileText,
      settingsIcon: Settings,
    },
    template: `
      <div style="padding: 0.75rem 1rem; border: 1px solid var(--iv-color-border); border-radius: var(--iv-radius-md);">
        <iv-navigation-menu
          [orientation]="orientation"
          [variant]="variant"
          [responsiveMode]="responsiveMode"
          [responsiveBreakpoint]="responsiveBreakpoint"
          [mobileMenuAriaLabel]="mobileMenuAriaLabel"
          [ariaLabel]="ariaLabel"
          (itemSelect)="itemSelect($event)"
        >
          <iv-navigation-item [active]="true">
            <iv-navigation-item-icon><lucide-icon [img]="dashboardIcon" [size]="16" /></iv-navigation-item-icon>
            <iv-navigation-item-label>Overview</iv-navigation-item-label>
          </iv-navigation-item>
          <iv-navigation-item>
            <iv-navigation-item-icon><lucide-icon [img]="cartIcon" [size]="16" /></iv-navigation-item-icon>
            <iv-navigation-item-label>Operations</iv-navigation-item-label>
            <iv-navigation-item>
              <iv-navigation-item-icon><lucide-icon [img]="fileIcon" [size]="16" /></iv-navigation-item-icon>
              <iv-navigation-item-label>Orders</iv-navigation-item-label>
            </iv-navigation-item>
            <iv-navigation-item>
              <iv-navigation-item-icon><lucide-icon [img]="settingsIcon" [size]="16" /></iv-navigation-item-icon>
              <iv-navigation-item-label>Settings</iv-navigation-item-label>
            </iv-navigation-item>
          </iv-navigation-item>
        </iv-navigation-menu>
      </div>
    `,
  }),
};

export const EmptyState: Story = {
  args: {
    orientation: 'horizontal',
  },
  render: (storyArgs) => ({
    props: storyArgs,
    template: `
      <div style="padding: 0.75rem 1rem;">
        <iv-navigation-menu
          [orientation]="orientation"
          [gap]="gap"
          [variant]="variant"
          [ariaLabel]="ariaLabel"
        />
      </div>
    `,
  }),
};
