import type { Meta, StoryObj } from '@storybook/angular';
import { IV_CARD_COMPONENTS, IvCardTitleComponent } from '../index';

const meta: Meta<IvCardTitleComponent> = {
  title: 'UI/Primitives/Card/IvCardTitle',
  component: IvCardTitleComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvCardTitleComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_CARD_COMPONENTS] },
    template: `<iv-card><iv-card-header><iv-card-title>Card Title</iv-card-title></iv-card-header></iv-card>`,
  }),
};
