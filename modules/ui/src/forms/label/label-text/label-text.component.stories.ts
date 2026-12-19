import type { Meta, StoryObj } from '@storybook/angular';
import { IvLabelComponent } from '../label';
import { IvLabelTextComponent } from './label-text.component';

const meta: Meta<IvLabelTextComponent> = {
  title: 'UI/Label/Text',
  component: IvLabelTextComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvLabelTextComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvLabelComponent, IvLabelTextComponent] },
    template: `
      <iv-label>
        <iv-label-text>Full Name</iv-label-text>
      </iv-label>
    `,
  }),
};
