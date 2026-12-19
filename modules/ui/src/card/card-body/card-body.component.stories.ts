import type { Meta, StoryObj } from '@storybook/angular';
import { IV_CARD_COMPONENTS, IvCardBodyComponent } from '../index';

const meta: Meta<IvCardBodyComponent> = {
  title: 'UI/Primitives/Card/IvCardBody',
  component: IvCardBodyComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvCardBodyComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_CARD_COMPONENTS] },
    template: `<iv-card><iv-card-body>Card body content</iv-card-body></iv-card>`,
  }),
};
