import type { Meta, StoryObj } from '@storybook/angular';
import { IvButtonComponent } from '../../button';
import { IV_CARD_COMPONENTS, IvCardActionsComponent } from '../index';

const meta: Meta<IvCardActionsComponent> = {
  title: 'UI/Primitives/Card/IvCardActions',
  component: IvCardActionsComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvCardActionsComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_CARD_COMPONENTS, IvButtonComponent] },
    template: `
      <iv-card>
        <iv-card-header>
          <iv-card-title>Actions Slot</iv-card-title>
          <iv-card-actions><iv-button size="sm">Edit</iv-button></iv-card-actions>
        </iv-card-header>
      </iv-card>
    `,
  }),
};
