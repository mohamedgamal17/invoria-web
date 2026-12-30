import type { Meta, StoryObj } from '@storybook/angular';
import { IvButtonComponent } from '../../button';
import { IV_DRAWER_COMPONENTS, IvDrawerHeaderComponent } from '../index';

const meta: Meta<IvDrawerHeaderComponent> = {
  title: 'UI/Overlays/Drawer/IvDrawerHeader',
  component: IvDrawerHeaderComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvDrawerHeaderComponent>;

export const Default: Story = {
  render: () => ({
    props: { visible: true },
    moduleMetadata: { imports: [...IV_DRAWER_COMPONENTS, IvButtonComponent] },
    template: `
      <iv-drawer [(visible)]="visible">
        <iv-drawer-header>
          <iv-drawer-title>Customer Details</iv-drawer-title>
          <iv-drawer-description>Review profile and billing preferences.</iv-drawer-description>
        </iv-drawer-header>
        <iv-drawer-body>Main drawer body content.</iv-drawer-body>
        <iv-drawer-footer>
          <iv-button appearance="outline" variant="secondary" text="Close" (click)="visible = false" />
        </iv-drawer-footer>
      </iv-drawer>
    `,
  }),
};
