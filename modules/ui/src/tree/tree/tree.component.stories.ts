import type { Meta, StoryObj } from '@storybook/angular';
import { FileText, Folder, FolderOpen, Home, Package, Settings, Users } from 'lucide-angular';
import { IvTreeItemComponent } from '../tree-item';
import { IvTreeComponent } from './index';

const meta: Meta<IvTreeComponent> = {
  title: 'UI/IvTree',
  component: IvTreeComponent,
  tags: ['autodocs'],
  argTypes: {
    gap: {
      control: { type: 'select' },
      options: ['none', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
    variant: {
      control: { type: 'select' },
      options: [null, 'default', 'pill', 'underline'],
    },
    connectorAppearance: {
      control: { type: 'select' },
      options: ['none', 'solid', 'dashed', 'dotted'],
    },
    styleClass: { control: 'text' },
    ariaLabel: { control: 'text' },
  },
  args: {
    gap: 'xs',
    variant: 'default',
    connectorAppearance: 'none',
    ariaLabel: 'Navigation tree',
  },
};

export default meta;
type Story = StoryObj<IvTreeComponent>;

export const DefaultTree: Story = {
  render: (args) => ({
    props: {
      ...args,
      homeIcon: Home,
      folderIcon: Folder,
      folderOpenIcon: FolderOpen,
      fileIcon: FileText,
      usersIcon: Users,
      packageIcon: Package,
      settingsIcon: Settings,
    },
    moduleMetadata: {
      imports: [IvTreeComponent, IvTreeItemComponent],
    },
    template: `
      <div style="max-width: 300px;">
        <iv-tree
          [gap]="gap"
          [variant]="variant"
          [connectorAppearance]="connectorAppearance"
          [ariaLabel]="ariaLabel"
        >
          <iv-tree-item label="Overview" [icon]="homeIcon" [active]="true" />
          <iv-tree-item label="Catalog" [icon]="folderOpenIcon" [expanded]="true" [badge]="12">
            <iv-tree-item label="Products" [icon]="packageIcon" [badge]="8" />
            <iv-tree-item label="Categories" [icon]="fileIcon" />
            <iv-tree-item label="Archived" [icon]="folderIcon" [disabled]="true" />
          </iv-tree-item>
          <iv-tree-item label="Customers" [icon]="usersIcon" [badge]="'New'">
            <iv-tree-item label="Active Accounts" [icon]="fileIcon" />
            <iv-tree-item label="Pending Invites" [icon]="fileIcon" [badge]="3" />
          </iv-tree-item>
          <iv-tree-item label="Settings" [icon]="settingsIcon" />
        </iv-tree>
      </div>
    `,
  }),
};

export const DeepNesting: Story = {
  render: (args) => ({
    props: {
      ...args,
      folderIcon: Folder,
      fileIcon: FileText,
    },
    moduleMetadata: {
      imports: [IvTreeComponent, IvTreeItemComponent],
    },
    template: `
      <div style="max-width: 320px;">
        <iv-tree
          [gap]="gap"
          [variant]="variant"
          [connectorAppearance]="connectorAppearance"
          [ariaLabel]="ariaLabel"
        >
          <iv-tree-item label="Workspace" [icon]="folderIcon" [expanded]="true">
            <iv-tree-item label="Modules" [icon]="folderIcon" [expanded]="true">
              <iv-tree-item label="UI Library" [icon]="folderIcon" [expanded]="true">
                <iv-tree-item label="Sidebar" [icon]="fileIcon" [active]="true" />
                <iv-tree-item label="Tree" [icon]="fileIcon" />
              </iv-tree-item>
              <iv-tree-item label="Core" [icon]="folderIcon">
                <iv-tree-item label="Auth Service" [icon]="fileIcon" />
              </iv-tree-item>
            </iv-tree-item>
          </iv-tree-item>
        </iv-tree>
      </div>
    `,
  }),
};

export const PillVariant: Story = {
  args: {
    variant: 'pill',
    gap: 'xs',
  },
  render: (args) => ({
    props: {
      ...args,
      folderIcon: Folder,
      fileIcon: FileText,
      settingsIcon: Settings,
    },
    moduleMetadata: {
      imports: [IvTreeComponent, IvTreeItemComponent],
    },
    template: `
      <div style="max-width: 300px;">
        <iv-tree [gap]="gap" [variant]="variant">
          <iv-tree-item label="Reports" [icon]="folderIcon" [active]="true" [expanded]="true">
            <iv-tree-item label="Sales Summary" [icon]="fileIcon" [badge]="24" />
            <iv-tree-item label="Profit Margins" [icon]="fileIcon" />
          </iv-tree-item>
          <iv-tree-item label="Preferences" [icon]="settingsIcon" />
        </iv-tree>
      </div>
    `,
  }),
};

export const UnderlineVariant: Story = {
  args: {
    variant: 'underline',
    gap: 'xs',
  },
  render: (args) => ({
    props: {
      ...args,
      folderIcon: Folder,
      fileIcon: FileText,
    },
    moduleMetadata: {
      imports: [IvTreeComponent, IvTreeItemComponent],
    },
    template: `
      <div style="max-width: 300px;">
        <iv-tree [gap]="gap" [variant]="variant">
          <iv-tree-item label="Documentation" [icon]="folderIcon" [active]="true" [expanded]="true">
            <iv-tree-item label="Getting Started" [icon]="fileIcon" />
            <iv-tree-item label="Components" [icon]="fileIcon" />
          </iv-tree-item>
        </iv-tree>
      </div>
    `,
  }),
};

export const EmptyTree: Story = {
  render: (args) => ({
    props: { ...args },
    moduleMetadata: {
      imports: [IvTreeComponent],
    },
    template: `
      <div style="max-width: 300px;">
        <iv-tree [gap]="gap" [variant]="variant" [ariaLabel]="ariaLabel" />
      </div>
    `,
  }),
};

export const SolidConnectors: Story = {
  args: {
    connectorAppearance: 'solid',
    gap: 'xs',
  },
  render: DeepNesting.render,
};

export const DashedConnectors: Story = {
  args: {
    connectorAppearance: 'dashed',
    gap: 'xs',
  },
  render: DeepNesting.render,
};

export const DottedConnectors: Story = {
  args: {
    connectorAppearance: 'dotted',
    gap: 'xs',
  },
  render: DeepNesting.render,
};

export const ConnectorWithPillVariant: Story = {
  args: {
    variant: 'pill',
    connectorAppearance: 'solid',
    gap: 'xs',
  },
  render: DeepNesting.render,
};
