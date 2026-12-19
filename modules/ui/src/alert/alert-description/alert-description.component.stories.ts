import type { Meta, StoryObj } from '@storybook/angular';
import { IV_ALERT_COMPONENTS, IvAlertDescriptionComponent } from '../index';

const meta: Meta<IvAlertDescriptionComponent> = {
  title: 'UI/Alert/IvAlertDescription',
  component: IvAlertDescriptionComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvAlertDescriptionComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_ALERT_COMPONENTS] },
    template: `<iv-alert><iv-alert-description>Alert body description.</iv-alert-description></iv-alert>`,
  }),
};
