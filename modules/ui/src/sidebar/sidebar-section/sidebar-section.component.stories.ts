import type { Meta, StoryObj } from '@storybook/angular';
import { FileText, Folder, Home, LucideAngularModule, Users } from 'lucide-angular';
import {
  IvListComponent,
  IvListItemBadgeComponent,
  IvListItemComponent,
  IvListItemIconComponent,
  IvListItemLabelComponent,
} from '../../list';
import {
  IvTreeComponent,
  IvTreeItemComponent,
  IvTreeItemIconComponent,
  IvTreeItemLabelComponent,
} from '../../tree';
import { IvSidebarSectionComponent, IvSidebarSectionLabelComponent } from '../index';

const meta: Meta<IvSidebarSectionComponent> = {
  title: 'UI/IvSidebarSection',
  component: IvSidebarSectionComponent,
  tags: ['autodocs'],
  argTypes: {
    styleClass: { control: 'text' },
    ariaLabel: { control: 'text' },
  },
  args: {
    ariaLabel: 'Navigation',
  },
};

export default meta;
type Story = StoryObj<IvSidebarSectionComponent>;

const listImports = [
  LucideAngularModule,
  IvSidebarSectionComponent,
  IvSidebarSectionLabelComponent,
  IvListComponent,
  IvListItemComponent,
  IvListItemIconComponent,
  IvListItemLabelComponent,
  IvListItemBadgeComponent,
];

const treeImports = [
  LucideAngularModule,
  IvSidebarSectionComponent,
  IvSidebarSectionLabelComponent,
  IvTreeComponent,
  IvTreeItemComponent,
  IvTreeItemIconComponent,
  IvTreeItemLabelComponent,
];

export const WithListContent: Story = {
  render: (args) => ({
    props: {
      ...args,
      homeIcon: Home,
      usersIcon: Users,
    },
    moduleMetadata: {
      imports: listImports,
    },
    template: `
      <div style="max-width: 260px;">
        <iv-sidebar-section [styleClass]="styleClass" [ariaLabel]="ariaLabel">
          <iv-sidebar-section-label>Navigation</iv-sidebar-section-label>
          <iv-list gap="xs">
            <iv-list-item [active]="true">
              <iv-list-item-icon><lucide-icon [img]="homeIcon" [size]="16" /></iv-list-item-icon>
              <iv-list-item-label>Overview</iv-list-item-label>
            </iv-list-item>
            <iv-list-item>
              <iv-list-item-icon><lucide-icon [img]="usersIcon" [size]="16" /></iv-list-item-icon>
              <iv-list-item-label>Customers</iv-list-item-label>
              <iv-list-item-badge>12</iv-list-item-badge>
            </iv-list-item>
          </iv-list>
        </iv-sidebar-section>
      </div>
    `,
  }),
};

export const WithTreeContent: Story = {
  args: {
    ariaLabel: 'Explorer',
  },
  render: (args) => ({
    props: {
      ...args,
      folderIcon: Folder,
      fileIcon: FileText,
    },
    moduleMetadata: {
      imports: treeImports,
    },
    template: `
      <div style="max-width: 260px;">
        <iv-sidebar-section [styleClass]="styleClass" [ariaLabel]="ariaLabel">
          <iv-sidebar-section-label>Explorer</iv-sidebar-section-label>
          <iv-tree gap="xs">
            <iv-tree-item [expanded]="true">
              <iv-tree-item-icon><lucide-icon [img]="folderIcon" [size]="16" /></iv-tree-item-icon>
              <iv-tree-item-label>Workspace</iv-tree-item-label>
              <iv-tree-item [active]="true">
                <iv-tree-item-icon><lucide-icon [img]="fileIcon" [size]="16" /></iv-tree-item-icon>
                <iv-tree-item-label>README.md</iv-tree-item-label>
              </iv-tree-item>
            </iv-tree-item>
          </iv-tree>
        </iv-sidebar-section>
      </div>
    `,
  }),
};

export const WithoutLabel: Story = {
  render: (args) => ({
    props: {
      ...args,
      homeIcon: Home,
      usersIcon: Users,
    },
    moduleMetadata: {
      imports: listImports,
    },
    template: `
      <div style="max-width: 260px;">
        <iv-sidebar-section [styleClass]="styleClass" [ariaLabel]="ariaLabel">
          <iv-list gap="xs">
            <iv-list-item [active]="true">
              <iv-list-item-icon><lucide-icon [img]="homeIcon" [size]="16" /></iv-list-item-icon>
              <iv-list-item-label>Overview</iv-list-item-label>
            </iv-list-item>
            <iv-list-item>
              <iv-list-item-icon><lucide-icon [img]="usersIcon" [size]="16" /></iv-list-item-icon>
              <iv-list-item-label>Customers</iv-list-item-label>
              <iv-list-item-badge>12</iv-list-item-badge>
            </iv-list-item>
          </iv-list>
        </iv-sidebar-section>
      </div>
    `,
  }),
};
