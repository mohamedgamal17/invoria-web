import type { Meta, StoryObj } from '@storybook/angular';
import { IV_DRAWER_COMPONENTS, IvDrawerTitleComponent } from '../index';

const meta: Meta<IvDrawerTitleComponent> = {
  title: 'UI/Overlays/Drawer/IvDrawerTitle',
  component: IvDrawerTitleComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvDrawerTitleComponent>;

export const Default: Story = {
  render: () => ({
    props: { visible: true },
    moduleMetadata: { imports: [...IV_DRAWER_COMPONENTS] },
    template: `
      <iv-drawer [(visible)]="visible">
        <iv-drawer-header>
          <iv-drawer-title>Order Summary</iv-drawer-title>
        </iv-drawer-header>
        <iv-drawer-body>Title typography adapts automatically to light and dark themes.</iv-drawer-body>
      </iv-drawer>
    `,
  }),
};
