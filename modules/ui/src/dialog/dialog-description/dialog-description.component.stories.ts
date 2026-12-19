import type { Meta, StoryObj } from '@storybook/angular';
import { IV_DIALOG_COMPONENTS, IvDialogDescriptionComponent } from '../index';

const meta: Meta<IvDialogDescriptionComponent> = {
  title: 'UI/Overlays/Dialog/IvDialogDescription',
  component: IvDialogDescriptionComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvDialogDescriptionComponent>;

export const Default: Story = {
  render: () => ({
    props: { visible: false },
    moduleMetadata: { imports: [...IV_DIALOG_COMPONENTS] },
    template: `<iv-dialog [(visible)]="visible"><iv-dialog-header><iv-dialog-description>Dialog subtitle</iv-dialog-description></iv-dialog-header></iv-dialog>`,
  }),
};
