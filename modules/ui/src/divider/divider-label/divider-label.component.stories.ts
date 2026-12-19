import type { Meta, StoryObj } from '@storybook/angular';
import { IvDividerComponent } from '../divider';
import { IvDividerLabelComponent } from './divider-label.component';

const meta: Meta<IvDividerComponent> = {
  title: 'UI/Divider/Label',
  component: IvDividerLabelComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvDividerLabelComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvDividerComponent, IvDividerLabelComponent] },
    template: `
      <iv-divider>
        <iv-divider-label>OR</iv-divider-label>
      </iv-divider>
    `,
  }),
};
