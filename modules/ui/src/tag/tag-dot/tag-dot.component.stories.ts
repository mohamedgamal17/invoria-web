import type { Meta, StoryObj } from '@storybook/angular';
import { IV_TAG_COMPONENTS, IvTagDotComponent } from '../index';

const meta: Meta<IvTagDotComponent> = {
  title: 'UI/Tag/IvTagDot',
  component: IvTagDotComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvTagDotComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_TAG_COMPONENTS] },
    template: `<iv-tag tone="success"><iv-tag-dot /> Active</iv-tag>`,
  }),
};
