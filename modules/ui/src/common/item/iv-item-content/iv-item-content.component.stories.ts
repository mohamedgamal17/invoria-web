import type { Meta, StoryObj } from '@storybook/angular';
import { IV_ITEM_COMPONENTS, IvItemContentComponent } from '../index';

const meta: Meta<IvItemContentComponent> = {
  title: 'UI/Common/Item/IvItemContent',
  component: IvItemContentComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvItemContentComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_ITEM_COMPONENTS] },
    template: `
      <iv-item variant="outlined">
        <iv-item-content>
          <iv-item-title>Primary Title</iv-item-title>
          <iv-item-description>Supporting description line</iv-item-description>
        </iv-item-content>
      </iv-item>
    `,
  }),
};
