import type { Meta, StoryObj } from '@storybook/angular';
import { IvSidebarSectionComponent } from '../sidebar-section';
import { IvSidebarSectionLabelComponent } from './sidebar-section-label.component';

const meta: Meta<IvSidebarSectionLabelComponent> = {
  title: 'UI/Sidebar/SectionLabel',
  component: IvSidebarSectionLabelComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvSidebarSectionLabelComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvSidebarSectionComponent, IvSidebarSectionLabelComponent] },
    template: `
      <iv-sidebar-section>
        <iv-sidebar-section-label>Operations</iv-sidebar-section-label>
      </iv-sidebar-section>
    `,
  }),
};
