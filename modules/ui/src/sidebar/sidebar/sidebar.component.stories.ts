import type { Meta, StoryObj } from '@storybook/angular';
import {
  Bell,
  FileText,
  Folder,
  Home,
  LayoutDashboard,
  LogOut,
  Package,
  Settings,
  Users,
} from 'lucide-angular';
import { IvListComponent, IvListItemComponent } from '../../list';
import { IvNavigationItemComponent, IvNavigationMenuComponent } from '../../navigation-menu';
import { IvTreeComponent, IvTreeItemComponent } from '../../tree';
import { IvSidebarSectionComponent } from '../sidebar-section';
import { IvSidebarComponent } from './index';

const meta: Meta<IvSidebarComponent> = {
  title: 'UI/IvSidebar',
  component: IvSidebarComponent,
  tags: ['autodocs'],
  argTypes: {
    mode: {
      control: { type: 'select' },
      options: ['auto', 'expanded', 'collapsed', 'overlay'],
    },
    appearance: {
      control: { type: 'select' },
      options: ['default', 'inset', 'floating', 'transparent'],
    },
    position: {
      control: { type: 'select' },
      options: ['start', 'end'],
    },
    collapsed: { control: 'boolean' },
    width: { control: 'text' },
    collapsedWidth: { control: 'text' },
    ariaLabel: { control: 'text' },
    collapsedChange: { action: 'collapsedChanged' },
  },
  args: {
    mode: 'expanded',
    appearance: 'default',
    position: 'start',
    collapsed: false,
    width: '260px',
    collapsedWidth: '64px',
    ariaLabel: 'Primary navigation',
  },
};

export default meta;
type Story = StoryObj<IvSidebarComponent>;

export const ExpandedWithListAndTree: Story = {
  render: (args) => ({
    props: {
      ...args,
      homeIcon: Home,
      dashboardIcon: LayoutDashboard,
      usersIcon: Users,
      packageIcon: Package,
      folderIcon: Folder,
      fileIcon: FileText,
      bellIcon: Bell,
      settingsIcon: Settings,
      logoutIcon: LogOut,
    },
    moduleMetadata: {
      imports: [
        IvSidebarComponent,
        IvSidebarSectionComponent,
        IvListComponent,
        IvListItemComponent,
        IvTreeComponent,
        IvTreeItemComponent,
      ],
    },
    template: `
      <div style="height: 520px; display: flex; border: 1px solid var(--iv-color-border);">
        <iv-sidebar
          [mode]="mode"
          [appearance]="appearance"
          [position]="position"
          [collapsed]="collapsed"
          [width]="width"
          [collapsedWidth]="collapsedWidth"
          [ariaLabel]="ariaLabel"
        >
          <div ivSidebarHeader style="font-weight: 600; font-size: 1rem;">Invoria</div>

          <iv-sidebar-section label="Main">
            <iv-list gap="xs" variant="default">
              <iv-list-item label="Dashboard" [icon]="dashboardIcon" [active]="true" />
              <iv-list-item label="Customers" [icon]="usersIcon" [badge]="24" />
              <iv-list-item label="Notifications" [icon]="bellIcon" [badge]="3" />
            </iv-list>
          </iv-sidebar-section>

          <iv-sidebar-section label="Workspace">
            <iv-tree gap="xs" variant="default">
              <iv-tree-item label="Catalog" [icon]="folderIcon" [expanded]="true">
                <iv-tree-item label="Products" [icon]="packageIcon" [badge]="12" />
                <iv-tree-item label="Categories" [icon]="fileIcon" />
              </iv-tree-item>
              <iv-tree-item label="Reports" [icon]="folderIcon">
                <iv-tree-item label="Sales" [icon]="fileIcon" />
                <iv-tree-item label="Profit" [icon]="fileIcon" />
              </iv-tree-item>
            </iv-tree>
          </iv-sidebar-section>

          <div ivSidebarFooter>
            <iv-list gap="xs">
              <iv-list-item label="Settings" [icon]="settingsIcon" />
              <iv-list-item label="Sign Out" [icon]="logoutIcon" />
            </iv-list>
          </div>
        </iv-sidebar>

        <main style="flex: 1; padding: 1.5rem;">
          Main content area
        </main>
      </div>
    `,
  }),
};

export const CollapsedRail: Story = {
  args: {
    mode: 'collapsed',
    collapsed: true,
  },
  render: ExpandedWithListAndTree.render,
};

export const CollapsedWithActiveTreeChild: Story = {
  args: {
    mode: 'collapsed',
    collapsed: true,
  },
  render: (args) => ({
    props: {
      ...args,
      dashboardIcon: LayoutDashboard,
      usersIcon: Users,
      folderIcon: Folder,
      packageIcon: Package,
      fileIcon: FileText,
      settingsIcon: Settings,
    },
    moduleMetadata: {
      imports: [
        IvSidebarComponent,
        IvSidebarSectionComponent,
        IvListComponent,
        IvListItemComponent,
        IvTreeComponent,
        IvTreeItemComponent,
      ],
    },
    template: `
      <div style="height: 520px; display: flex; border: 1px solid var(--iv-color-border);">
        <iv-sidebar
          [mode]="mode"
          [appearance]="appearance"
          [position]="position"
          [collapsed]="collapsed"
          [width]="width"
          [collapsedWidth]="collapsedWidth"
          [ariaLabel]="ariaLabel"
        >
          <div ivSidebarHeader style="font-weight: 600; font-size: 1rem;">I</div>

          <iv-sidebar-section label="Main">
            <iv-list gap="xs" variant="default">
              <iv-list-item label="Dashboard" [icon]="dashboardIcon" />
              <iv-list-item label="Customers" [icon]="usersIcon" [badge]="24" />
            </iv-list>
          </iv-sidebar-section>

          <iv-sidebar-section label="Workspace">
            <iv-tree gap="xs" variant="default">
              <iv-tree-item label="Catalog" [icon]="folderIcon" [expanded]="true">
                <iv-tree-item label="Products" [icon]="packageIcon" [active]="true" [badge]="12" />
                <iv-tree-item label="Categories" [icon]="fileIcon" />
              </iv-tree-item>
              <iv-tree-item label="Reports" [icon]="folderIcon">
                <iv-tree-item label="Sales" [icon]="fileIcon" />
                <iv-tree-item label="Profit" [icon]="fileIcon" />
              </iv-tree-item>
            </iv-tree>
          </iv-sidebar-section>

          <div ivSidebarFooter>
            <iv-list gap="xs">
              <iv-list-item label="Settings" [icon]="settingsIcon" />
            </iv-list>
          </div>
        </iv-sidebar>

        <main style="flex: 1; padding: 1.5rem;">
          Click the Catalog or Reports icon to open the collapsed tree flyout.
        </main>
      </div>
    `,
  }),
};

export const CollapsedWithTextHeader: Story = {
  args: {
    mode: 'collapsed',
    collapsed: true,
    appearance: 'floating',
  },
  render: ExpandedWithListAndTree.render,
};

export const InsetAppearance: Story = {
  args: {
    appearance: 'inset',
  },
  render: ExpandedWithListAndTree.render,
};

export const FloatingAppearance: Story = {
  args: {
    appearance: 'floating',
  },
  render: ExpandedWithListAndTree.render,
};

export const TransparentAppearance: Story = {
  args: {
    appearance: 'transparent',
  },
  render: ExpandedWithListAndTree.render,
};

export const EndPosition: Story = {
  args: {
    position: 'end',
  },
  render: (args) => ({
    props: {
      ...args,
      homeIcon: Home,
      settingsIcon: Settings,
    },
    moduleMetadata: {
      imports: [
        IvSidebarComponent,
        IvSidebarSectionComponent,
        IvListComponent,
        IvListItemComponent,
      ],
    },
    template: `
      <div style="height: 400px; display: flex; border: 1px solid var(--iv-color-border);">
        <main style="flex: 1; padding: 1.5rem;">Main content</main>
        <iv-sidebar [mode]="mode" [appearance]="appearance" [position]="position" [collapsed]="collapsed">
          <iv-sidebar-section label="Inspector">
            <iv-list gap="xs">
              <iv-list-item label="Overview" [icon]="homeIcon" [active]="true" />
              <iv-list-item label="Settings" [icon]="settingsIcon" />
            </iv-list>
          </iv-sidebar-section>
        </iv-sidebar>
      </div>
    `,
  }),
};

export const DarkMode: Story = {
  render: (args) => ({
    props: {
      ...args,
      dashboardIcon: LayoutDashboard,
      usersIcon: Users,
      folderIcon: Folder,
      fileIcon: FileText,
      settingsIcon: Settings,
    },
    moduleMetadata: {
      imports: [
        IvSidebarComponent,
        IvSidebarSectionComponent,
        IvListComponent,
        IvListItemComponent,
        IvTreeComponent,
        IvTreeItemComponent,
      ],
    },
    template: `
      <div class="dark" style="height: 440px; display: flex; background: var(--iv-color-surface); color: var(--iv-color-foreground); border: 1px solid var(--iv-color-border);">
        <iv-sidebar [mode]="mode" [appearance]="appearance" [collapsed]="collapsed">
          <div ivSidebarHeader style="font-weight: 600;">Invoria Dark</div>
          <iv-sidebar-section label="Navigation">
            <iv-list gap="xs">
              <iv-list-item label="Dashboard" [icon]="dashboardIcon" [active]="true" />
              <iv-list-item label="Customers" [icon]="usersIcon" [badge]="8" />
            </iv-list>
          </iv-sidebar-section>
          <iv-sidebar-section label="Files">
            <iv-tree gap="xs">
              <iv-tree-item label="Documents" [icon]="folderIcon" [expanded]="true">
                <iv-tree-item label="Specs" [icon]="fileIcon" />
              </iv-tree-item>
            </iv-tree>
          </iv-sidebar-section>
          <div ivSidebarFooter>
            <iv-list gap="xs">
              <iv-list-item label="Settings" [icon]="settingsIcon" />
            </iv-list>
          </div>
        </iv-sidebar>
        <main style="flex: 1; padding: 1.5rem;">Dark surface preview</main>
      </div>
    `,
  }),
};

export const EmptySidebar: Story = {
  render: (args) => ({
    props: { ...args },
    moduleMetadata: {
      imports: [IvSidebarComponent],
    },
    template: `
      <div style="height: 300px; display: flex; border: 1px solid var(--iv-color-border);">
        <iv-sidebar [mode]="mode" [appearance]="appearance" [collapsed]="collapsed" />
        <main style="flex: 1; padding: 1.5rem;">Empty sidebar</main>
      </div>
    `,
  }),
};

export const WithNavigationMenu: Story = {
  render: (args) => ({
    props: {
      ...args,
      dashboardIcon: LayoutDashboard,
      usersIcon: Users,
      folderIcon: Folder,
      packageIcon: Package,
      fileIcon: FileText,
      settingsIcon: Settings,
      logoutIcon: LogOut,
    },
    moduleMetadata: {
      imports: [
        IvSidebarComponent,
        IvSidebarSectionComponent,
        IvNavigationMenuComponent,
        IvNavigationItemComponent,
      ],
    },
    template: `
      <div style="height: 520px; display: flex; border: 1px solid var(--iv-color-border);">
        <iv-sidebar
          [mode]="mode"
          [appearance]="appearance"
          [position]="position"
          [collapsed]="collapsed"
          [width]="width"
          [collapsedWidth]="collapsedWidth"
          [ariaLabel]="ariaLabel"
        >
          <div ivSidebarHeader style="font-weight: 600; font-size: 1rem;">Invoria</div>

          <iv-sidebar-section label="Main">
            <iv-navigation-menu orientation="vertical" gap="xs">
              <iv-navigation-item label="Dashboard" [icon]="dashboardIcon" [active]="true" />
              <iv-navigation-item label="Customers" [icon]="usersIcon" [badge]="24" />
              <iv-navigation-item label="Catalog" [icon]="folderIcon" [expanded]="true">
                <iv-navigation-item label="Products" [icon]="packageIcon" [badge]="12" />
                <iv-navigation-item label="Categories" [icon]="fileIcon" />
              </iv-navigation-item>
            </iv-navigation-menu>
          </iv-sidebar-section>

          <div ivSidebarFooter>
            <iv-navigation-menu orientation="vertical" gap="xs">
              <iv-navigation-item label="Settings" [icon]="settingsIcon" />
              <iv-navigation-item label="Sign Out" [icon]="logoutIcon" />
            </iv-navigation-menu>
          </div>
        </iv-sidebar>

        <main style="flex: 1; padding: 1.5rem;">
          Navigation menu inside IvSidebar (toggle collapsed in Controls to test rail flyouts).
        </main>
      </div>
    `,
  }),
};
