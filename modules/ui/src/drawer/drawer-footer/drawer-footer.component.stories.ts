import type { Meta, StoryObj } from '@storybook/angular';
import { IvButtonComponent } from '../../button';
import { IV_DRAWER_COMPONENTS, IvDrawerFooterComponent } from '../index';

const meta: Meta<IvDrawerFooterComponent> = {
  title: 'UI/Overlays/Drawer/IvDrawerFooter',
  component: IvDrawerFooterComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvDrawerFooterComponent>;

export const Default: Story = {
  render: () => ({
    props: { visible: true },
    moduleMetadata: { imports: [...IV_DRAWER_COMPONENTS, IvButtonComponent] },
    template: `
      <iv-drawer [(visible)]="visible">
        <iv-drawer-header>
          <iv-drawer-title>Settings</iv-drawer-title>
        </iv-drawer-header>
        <iv-drawer-body>Update workspace preferences.</iv-drawer-body>
        <iv-drawer-footer>
          <iv-button appearance="outline" variant="secondary" text="Cancel" (click)="visible = false" />
          <iv-button text="Apply" (click)="visible = false" />
        </iv-drawer-footer>
      </iv-drawer>
    `,
  }),
};
