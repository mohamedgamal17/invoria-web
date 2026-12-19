import type { Meta, StoryObj } from '@storybook/angular';
import { IV_CARD_COMPONENTS, IvCardDescriptionComponent } from '../index';

const meta: Meta<IvCardDescriptionComponent> = {
  title: 'UI/Primitives/Card/IvCardDescription',
  component: IvCardDescriptionComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvCardDescriptionComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_CARD_COMPONENTS] },
    template: `
      <iv-card>
        <iv-card-header>
          <iv-card-title>Account</iv-card-title>
          <iv-card-description>Manage billing and notification settings.</iv-card-description>
        </iv-card-header>
      </iv-card>
    `,
  }),
};
