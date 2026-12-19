import type { Meta, StoryObj } from '@storybook/angular';
import { IV_DIALOG_COMPONENTS, IvDialogTitleComponent } from '../index';

const meta: Meta<IvDialogTitleComponent> = {
  title: 'UI/Overlays/Dialog/IvDialogTitle',
  component: IvDialogTitleComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvDialogTitleComponent>;

export const Default: Story = {
  render: () => ({
    props: { visible: false },
    moduleMetadata: { imports: [...IV_DIALOG_COMPONENTS] },
    template: `<iv-dialog [(visible)]="visible"><iv-dialog-header><iv-dialog-title>Dialog Title</iv-dialog-title></iv-dialog-header></iv-dialog>`,
  }),
};
