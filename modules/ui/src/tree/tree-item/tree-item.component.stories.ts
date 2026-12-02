import type { Meta, StoryObj } from '@storybook/angular';
import { FileText, Folder, Settings } from 'lucide-angular';
import { IvTreeItemComponent } from './index';

const meta: Meta<IvTreeItemComponent> = {
  title: 'UI/IvTreeItem',
  component: IvTreeItemComponent,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    active: { control: 'boolean' },
    disabled: { control: 'boolean' },
    expanded: { control: 'boolean' },
    expandable: { control: 'boolean' },
    badge: { control: 'text' },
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
    label: 'Documents',
    icon: Folder,
    active: false,
    disabled: false,
    expanded: false,
    expandable: false,
    badge: null,
    variant: 'default',
  },
};

export default meta;
type Story = StoryObj<IvTreeItemComponent>;

export const Default: Story = {};

export const ActiveWithBadge: Story = {
  args: {
    label: 'Invoices',
    icon: FileText,
    active: true,
    badge: 14,
  },
};

export const ExpandableCollapsed: Story = {
  args: {
    label: 'Projects',
    icon: Folder,
    expandable: true,
    expanded: false,
    badge: 5,
  },
};

export const ExpandedWithSubtree: Story = {
  render: (args) => ({
    props: {
      ...args,
      folderIcon: Folder,
      fileIcon: FileText,
    },
    moduleMetadata: {
      imports: [IvTreeItemComponent],
    },
    template: `
      <div style="max-width: 280px;">
        <iv-tree-item label="Parent Folder" [icon]="folderIcon" [expanded]="true" [badge]="2">
          <iv-tree-item label="Child Document" [icon]="fileIcon" [active]="true" />
          <iv-tree-item label="Another Document" [icon]="fileIcon" />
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
      imports: [IvTreeItemComponent],
    },
    template: `
      <div style="max-width: 280px;">
        <iv-tree-item
          label="Active Folder"
          [icon]="folderIcon"
          [active]="true"
          [expanded]="true"
          [badge]="3"
          [variant]="variant"
        >
          <iv-tree-item label="Child Document" [icon]="fileIcon" [variant]="variant" />
          <iv-tree-item label="Another Document" [icon]="fileIcon" [variant]="variant" />
        </iv-tree-item>
      </div>
    `,
  }),
};

export const Disabled: Story = {
  args: {
    label: 'Restricted Settings',
    icon: Settings,
    disabled: true,
    expandable: true,
  },
};
