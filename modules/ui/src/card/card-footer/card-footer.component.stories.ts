import type { Meta, StoryObj } from '@storybook/angular';
import { IvButtonComponent } from '../../button';
import { IV_CARD_COMPONENTS, IvCardFooterComponent } from '../index';

const meta: Meta<IvCardFooterComponent> = {
  title: 'UI/Primitives/Card/IvCardFooter',
  component: IvCardFooterComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvCardFooterComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_CARD_COMPONENTS, IvButtonComponent] },
    template: `
      <iv-card>
        <iv-card-body>Confirm changes</iv-card-body>
        <iv-card-footer><iv-button size="sm">Save</iv-button></iv-card-footer>
      </iv-card>
    `,
  }),
};
