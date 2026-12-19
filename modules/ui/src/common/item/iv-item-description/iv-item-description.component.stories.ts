import type { Meta, StoryObj } from '@storybook/angular';
import { IV_ITEM_COMPONENTS, IvItemDescriptionComponent } from '../index';

const meta: Meta<IvItemDescriptionComponent> = {
  title: 'UI/Common/Item/IvItemDescription',
  component: IvItemDescriptionComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvItemDescriptionComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_ITEM_COMPONENTS] },
    template: `
      <iv-item variant="outlined">
        <iv-item-content>
          <iv-item-title>Order #1042</iv-item-title>
          <iv-item-description>Updated 5 minutes ago</iv-item-description>
        </iv-item-content>
      </iv-item>
    `,
  }),
};
