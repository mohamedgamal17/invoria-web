import type { Meta, StoryObj } from '@storybook/angular';
import { IV_ITEM_COMPONENTS, IvItemTitleComponent } from '../index';

const meta: Meta<IvItemTitleComponent> = {
  title: 'UI/Common/Item/IvItemTitle',
  component: IvItemTitleComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvItemTitleComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_ITEM_COMPONENTS] },
    template: `
      <iv-item variant="outlined">
        <iv-item-content><iv-item-title>Order #1042</iv-item-title></iv-item-content>
      </iv-item>
    `,
  }),
};
