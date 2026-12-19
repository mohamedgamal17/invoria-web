import type { Meta, StoryObj } from '@storybook/angular';
import { IvProgressBarComponent } from '../progress-bar';
import { IvProgressBarValueComponent } from './progress-bar-value.component';

const meta: Meta<IvProgressBarValueComponent> = {
  title: 'UI/ProgressBar/Value',
  component: IvProgressBarValueComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvProgressBarValueComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvProgressBarComponent, IvProgressBarValueComponent] },
    template: `
      <iv-progress-bar [value]="65">
        <iv-progress-bar-value>65%</iv-progress-bar-value>
      </iv-progress-bar>
    `,
  }),
};
