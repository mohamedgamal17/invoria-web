import type { Meta, StoryObj } from '@storybook/angular';
import { IvButtonComponent } from '../../button';
import { IV_DIALOG_COMPONENTS, IvDialogFooterComponent } from '../index';

const meta: Meta<IvDialogFooterComponent> = {
  title: 'UI/Overlays/Dialog/IvDialogFooter',
  component: IvDialogFooterComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvDialogFooterComponent>;

export const Default: Story = {
  render: () => ({
    props: { visible: false },
    moduleMetadata: { imports: [...IV_DIALOG_COMPONENTS, IvButtonComponent] },
    template: `<iv-dialog [(visible)]="visible"><iv-dialog-footer><iv-button>Confirm</iv-button></iv-dialog-footer></iv-dialog>`,
  }),
};
