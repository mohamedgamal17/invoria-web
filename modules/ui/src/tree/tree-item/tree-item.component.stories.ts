import type { Meta, StoryObj } from '@storybook/angular';
import { FileText, Folder, Settings, LucideAngularModule } from 'lucide-angular';
import {
  IvTreeItemBadgeComponent,
  IvTreeItemComponent,
  IvTreeItemIconComponent,
  IvTreeItemLabelComponent,
} from '../index';

const meta: Meta<IvTreeItemComponent> = {
  title: 'UI/IvTreeItem',
  component: IvTreeItemComponent,
  tags: ['autodocs'],
  argTypes: {
    active: { control: 'boolean' },
    disabled: { control: 'boolean' },
    expanded: { control: 'boolean' },
    expandable: { control: 'boolean' },
    variant: {
      control: { type: 'select' },
      options: ['default', 'pill', 'underline'],
    },
    styleClass: { control: 'text' },
    ariaLabel: { control: 'text' },
    click: { action: 'clicked' },
    expandedChange: { action: 'expandedChanged' },
  },
  args: {
    active: false,
    disabled: false,
    expanded: false,
    expandable: false,
    variant: 'default',
  },
};

export default meta;
type Story = StoryObj<IvTreeItemComponent>;

const treeImports = [
  LucideAngularModule,
  IvTreeItemComponent,
  IvTreeItemIconComponent,
  IvTreeItemLabelComponent,
  IvTreeItemBadgeComponent,
];

export const Default: Story = {
  render: (args) => ({
    props: { ...args, folderIcon: Folder },
    moduleMetadata: { imports: treeImports },
    template: `
      <iv-tree-item
        [active]="active"
        [disabled]="disabled"
        [expanded]="expanded"
        [expandable]="expandable"
        [variant]="variant"
      >
        <iv-tree-item-icon><lucide-icon [img]="folderIcon" [size]="16" /></iv-tree-item-icon>
        <iv-tree-item-label>Documents</iv-tree-item-label>
      </iv-tree-item>
    `,
  }),
};

export const ActiveWithBadge: Story = {
  args: {
    active: true,
  },
  render: (args) => ({
    props: { ...args, fileIcon: FileText },
    moduleMetadata: { imports: treeImports },
    template: `
      <iv-tree-item
        [active]="active"
        [disabled]="disabled"
        [expanded]="expanded"
        [expandable]="expandable"
        [variant]="variant"
      >
        <iv-tree-item-icon><lucide-icon [img]="fileIcon" [size]="16" /></iv-tree-item-icon>
        <iv-tree-item-label>Invoices</iv-tree-item-label>
        <iv-tree-item-badge>14</iv-tree-item-badge>
      </iv-tree-item>
    `,
  }),
};

export const ExpandableCollapsed: Story = {
  args: {
    expandable: true,
    expanded: false,
  },
  render: (args) => ({
    props: { ...args, folderIcon: Folder },
    moduleMetadata: { imports: treeImports },
    template: `
      <iv-tree-item
        [active]="active"
        [disabled]="disabled"
        [expanded]="expanded"
        [expandable]="expandable"
        [variant]="variant"
      >
        <iv-tree-item-icon><lucide-icon [img]="folderIcon" [size]="16" /></iv-tree-item-icon>
        <iv-tree-item-label>Projects</iv-tree-item-label>
        <iv-tree-item-badge>5</iv-tree-item-badge>
      </iv-tree-item>
    `,
  }),
};

export const ExpandedWithSubtree: Story = {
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
      <div style="max-width: 280px;">
        <iv-tree-item [expanded]="true">
          <iv-tree-item-icon><lucide-icon [img]="folderIcon" [size]="16" /></iv-tree-item-icon>
          <iv-tree-item-label>Parent Folder</iv-tree-item-label>
          <iv-tree-item-badge>2</iv-tree-item-badge>
          <iv-tree-item [active]="true">
            <iv-tree-item-icon><lucide-icon [img]="fileIcon" [size]="16" /></iv-tree-item-icon>
            <iv-tree-item-label>Child Document</iv-tree-item-label>
          </iv-tree-item>
          <iv-tree-item>
            <iv-tree-item-icon><lucide-icon [img]="fileIcon" [size]="16" /></iv-tree-item-icon>
            <iv-tree-item-label>Another Document</iv-tree-item-label>
          </iv-tree-item>
        </iv-tree-item>
      </div>
    `,
  }),
};

export const ActiveExpandedParent: Story = {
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
      <div style="max-width: 280px;">
        <iv-tree-item [active]="true" [expanded]="true" [variant]="variant">
          <iv-tree-item-icon><lucide-icon [img]="folderIcon" [size]="16" /></iv-tree-item-icon>
          <iv-tree-item-label>Active Folder</iv-tree-item-label>
          <iv-tree-item-badge>3</iv-tree-item-badge>
          <iv-tree-item [variant]="variant">
            <iv-tree-item-icon><lucide-icon [img]="fileIcon" [size]="16" /></iv-tree-item-icon>
            <iv-tree-item-label>Child Document</iv-tree-item-label>
          </iv-tree-item>
          <iv-tree-item [variant]="variant">
            <iv-tree-item-icon><lucide-icon [img]="fileIcon" [size]="16" /></iv-tree-item-icon>
            <iv-tree-item-label>Another Document</iv-tree-item-label>
          </iv-tree-item>
        </iv-tree-item>
      </div>
    `,
  }),
};

export const Disabled: Story = {
  args: {
    disabled: true,
    expandable: true,
  },
  render: (args) => ({
    props: { ...args, settingsIcon: Settings },
    moduleMetadata: { imports: treeImports },
    template: `
      <iv-tree-item
        [active]="active"
        [disabled]="disabled"
        [expanded]="expanded"
        [expandable]="expandable"
        [variant]="variant"
      >
        <iv-tree-item-icon><lucide-icon [img]="settingsIcon" [size]="16" /></iv-tree-item-icon>
        <iv-tree-item-label>Restricted Settings</iv-tree-item-label>
      </iv-tree-item>
    `,
  }),
};
