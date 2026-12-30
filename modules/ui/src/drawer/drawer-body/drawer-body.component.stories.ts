import type { Meta, StoryObj } from '@storybook/angular';
import { IV_DRAWER_COMPONENTS, IvDrawerBodyComponent } from '../index';

const meta: Meta<IvDrawerBodyComponent> = {
  title: 'UI/Overlays/Drawer/IvDrawerBody',
  component: IvDrawerBodyComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvDrawerBodyComponent>;

export const Default: Story = {
  render: () => ({
    props: { visible: true },
    moduleMetadata: { imports: [...IV_DRAWER_COMPONENTS] },
    template: `
      <iv-drawer [(visible)]="visible">
        <iv-drawer-header>
          <iv-drawer-title>Drawer Body</iv-drawer-title>
        </iv-drawer-header>
        <iv-drawer-body>
          <p class="m-0 text-sm">First stacked block inside the scrollable body.</p>
          <p class="m-0 text-sm">Second stacked block spaced consistently by the surface mixin.</p>
        </iv-drawer-body>
      </iv-drawer>
    `,
  }),
};
