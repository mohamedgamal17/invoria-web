import type { Meta, StoryObj } from '@storybook/angular';
import { IV_DRAWER_COMPONENTS, IvDrawerDescriptionComponent } from '../index';

const meta: Meta<IvDrawerDescriptionComponent> = {
  title: 'UI/Overlays/Drawer/IvDrawerDescription',
  component: IvDrawerDescriptionComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvDrawerDescriptionComponent>;

export const Default: Story = {
  render: () => ({
    props: { visible: true },
    moduleMetadata: { imports: [...IV_DRAWER_COMPONENTS] },
    template: `
      <iv-drawer [(visible)]="visible">
        <iv-drawer-header>
          <iv-drawer-title>Export Report</iv-drawer-title>
          <iv-drawer-description>Choose your format and date range below.</iv-drawer-description>
        </iv-drawer-header>
        <iv-drawer-body>Description renders in muted foreground text.</iv-drawer-body>
      </iv-drawer>
    `,
  }),
};
