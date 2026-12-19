import type { Meta, StoryObj } from '@storybook/angular';
import { IV_DIALOG_COMPONENTS, IvDialogBodyComponent } from '../index';

const meta: Meta<IvDialogBodyComponent> = {
  title: 'UI/Overlays/Dialog/IvDialogBody',
  component: IvDialogBodyComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvDialogBodyComponent>;

export const Default: Story = {
  render: () => ({
    props: { visible: false },
    moduleMetadata: { imports: [...IV_DIALOG_COMPONENTS] },
    template: `<iv-dialog [(visible)]="visible"><iv-dialog-body>Body content</iv-dialog-body></iv-dialog>`,
  }),
};
