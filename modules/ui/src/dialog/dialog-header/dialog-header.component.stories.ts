import type { Meta, StoryObj } from '@storybook/angular';
import { IvButtonComponent } from '../../button';
import { IV_DIALOG_COMPONENTS, IvDialogHeaderComponent } from '../index';

const meta: Meta<IvDialogHeaderComponent> = {
  title: 'UI/Overlays/Dialog/IvDialogHeader',
  component: IvDialogHeaderComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvDialogHeaderComponent>;

export const Default: Story = {
  render: () => ({
    props: { visible: true },
    moduleMetadata: { imports: [...IV_DIALOG_COMPONENTS, IvButtonComponent] },
    template: `
      <iv-dialog [(visible)]="visible">
        <iv-dialog-header>
          <iv-dialog-title>Delete Record</iv-dialog-title>
          <iv-dialog-description>This action cannot be undone.</iv-dialog-description>
        </iv-dialog-header>
        <iv-dialog-body>Are you sure you want to continue?</iv-dialog-body>
        <iv-dialog-footer>
          <iv-button appearance="outline" variant="secondary">Cancel</iv-button>
          <iv-button variant="danger">Delete</iv-button>
        </iv-dialog-footer>
      </iv-dialog>
    `,
  }),
};
