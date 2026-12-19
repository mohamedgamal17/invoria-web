import type { Meta, StoryObj } from '@storybook/angular';
import { IV_ALERT_COMPONENTS, IvAlertTitleComponent } from '../index';

const meta: Meta<IvAlertTitleComponent> = {
  title: 'UI/Alert/IvAlertTitle',
  component: IvAlertTitleComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvAlertTitleComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_ALERT_COMPONENTS] },
    template: `<iv-alert><iv-alert-title>Alert Title</iv-alert-title></iv-alert>`,
  }),
};
