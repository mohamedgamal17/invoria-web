import type { Meta, StoryObj } from '@storybook/angular';
import { FileText, Folder, Home, Users } from 'lucide-angular';
import { IvListComponent, IvListItemComponent } from '../../list';
import { IvTreeComponent, IvTreeItemComponent } from '../../tree';
import { IvSidebarSectionComponent } from './index';

const meta: Meta<IvSidebarSectionComponent> = {
  title: 'UI/IvSidebarSection',
  component: IvSidebarSectionComponent,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    styleClass: { control: 'text' },
  },
  args: {
    label: 'Navigation',
  },
};

export default meta;
type Story = StoryObj<IvSidebarSectionComponent>;

export const WithListContent: Story = {
  render: (args) => ({
    props: {
      ...args,
      homeIcon: Home,
      usersIcon: Users,
    },
    moduleMetadata: {
      imports: [IvSidebarSectionComponent, IvListComponent, IvListItemComponent],
    },
    template: `
      <div style="max-width: 260px;">
        <iv-sidebar-section [label]="label" [styleClass]="styleClass">
          <iv-list gap="xs">
            <iv-list-item label="Overview" [icon]="homeIcon" [active]="true" />
            <iv-list-item label="Customers" [icon]="usersIcon" [badge]="12" />
          </iv-list>
        </iv-sidebar-section>
      </div>
    `,
  }),
};

export const WithTreeContent: Story = {
  args: {
    label: 'Explorer',
  },
  render: (args) => ({
    props: {
      ...args,
      folderIcon: Folder,
      fileIcon: FileText,
    },
    moduleMetadata: {
      imports: [IvSidebarSectionComponent, IvTreeComponent, IvTreeItemComponent],
    },
    template: `
      <div style="max-width: 260px;">
        <iv-sidebar-section [label]="label" [styleClass]="styleClass">
          <iv-tree gap="xs">
            <iv-tree-item label="Workspace" [icon]="folderIcon" [expanded]="true">
              <iv-tree-item label="README.md" [icon]="fileIcon" [active]="true" />
            </iv-tree-item>
          </iv-tree>
        </iv-sidebar-section>
      </div>
    `,
  }),
};

export const WithoutLabel: Story = {
  args: {
    label: '',
  },
  render: WithListContent.render,
};
