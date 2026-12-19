import type { Meta, StoryObj } from '@storybook/angular';
import { IvButtonComponent } from '../../button';
import { IV_ALERT_COMPONENTS, IvAlertActionsComponent } from '../index';

const meta: Meta<IvAlertActionsComponent> = {
  title: 'UI/Alert/IvAlertActions',
  component: IvAlertActionsComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvAlertActionsComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_ALERT_COMPONENTS, IvButtonComponent] },
    template: `
      <iv-alert severity="warning">
        <iv-alert-title>Unsaved changes</iv-alert-title>
        <iv-alert-actions><iv-button size="xs">Save</iv-button></iv-alert-actions>
      </iv-alert>
    `,
  }),
};
