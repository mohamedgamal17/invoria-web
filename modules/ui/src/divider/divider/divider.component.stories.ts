import type { Meta, StoryObj } from '@storybook/angular';
import { IV_DIVIDER_COMPONENTS, IvDividerComponent } from '../index';

const meta: Meta<IvDividerComponent> = {
  title: 'UI/Divider',
  component: IvDividerComponent,
  tags: ['autodocs'],
  argTypes: {
    orientation: {
      control: { type: 'select' },
      options: ['horizontal', 'vertical'],
    },
    variant: {
      control: { type: 'select' },
      options: ['solid', 'dashed'],
    },
    align: {
      control: { type: 'select' },
      options: ['start', 'center', 'end'],
    },
  },
  args: {
    orientation: 'horizontal',
    variant: 'solid',
    align: 'center',
  },
};

export default meta;
type Story = StoryObj<IvDividerComponent>;

export const Default: Story = {};

export const WithLabelsAndVariants: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_DIVIDER_COMPONENTS] },
    template: `
      <div class="flex flex-col gap-6 max-w-md">
        <iv-divider />
        <iv-divider variant="dashed" align="start">
          <iv-divider-label>Line Items</iv-divider-label>
        </iv-divider>
        <iv-divider align="center">
          <iv-divider-label>OR</iv-divider-label>
        </iv-divider>
        <iv-divider variant="dashed" align="end">
          <iv-divider-label>Summary</iv-divider-label>
        </iv-divider>
        <div class="flex items-center gap-4 h-8">
          <span>Left</span>
          <iv-divider orientation="vertical" />
          <span>Middle</span>
          <iv-divider orientation="vertical" variant="dashed" />
          <span>Right</span>
        </div>
      </div>
    `,
  }),
};
