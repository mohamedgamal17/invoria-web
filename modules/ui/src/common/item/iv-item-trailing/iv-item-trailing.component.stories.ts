import type { Meta, StoryObj } from '@storybook/angular';
import { IvTagComponent } from '../../../tag';
import { IV_ITEM_COMPONENTS, IvItemTrailingComponent } from '../index';

const meta: Meta<IvItemTrailingComponent> = {
  title: 'UI/Common/Item/IvItemTrailing',
  component: IvItemTrailingComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvItemTrailingComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_ITEM_COMPONENTS, IvTagComponent] },
    template: `
      <iv-item variant="outlined">
        <iv-item-content><iv-item-title>Trailing badge slot</iv-item-title></iv-item-content>
        <iv-item-trailing><iv-tag tone="success" size="sm">New</iv-tag></iv-item-trailing>
      </iv-item>
    `,
  }),
};
