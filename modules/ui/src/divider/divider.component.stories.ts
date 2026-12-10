import type { Meta, StoryObj } from '@storybook/angular';
import { IvDividerComponent } from './divider.component';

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
    label: { control: 'text' },
  },
  args: {
    orientation: 'horizontal',
    variant: 'solid',
    align: 'center',
    label: '',
  },
};

export default meta;
type Story = StoryObj<IvDividerComponent>;

export const Default: Story = {};

export const WithLabelsAndVariants: Story = {
  render: () => ({
    template: `
      <div class="flex flex-col gap-6 max-w-md">
        <iv-divider />
        <iv-divider variant="dashed" label="Line Items" align="start" />
        <iv-divider label="OR" align="center" />
        <iv-divider variant="dashed" label="Summary" align="end" />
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
