import type { Meta, StoryObj } from '@storybook/angular';
import { IvButtonComponent } from '../../button';
import { IvTooltipComponent } from './tooltip.component';
import { IvTooltipDirective } from '../tooltip.directive';

const meta: Meta<IvTooltipComponent> = {
  title: 'UI/Tooltip',
  component: IvTooltipComponent,
  tags: ['autodocs'],
  argTypes: {
    placement: {
      control: { type: 'select' },
      options: ['top', 'bottom', 'left', 'right'],
    },
    contentText: { control: 'text' },
  },
  args: {
    contentText: 'Anchored tooltip message',
    placement: 'top',
  },
};

export default meta;
type Story = StoryObj<IvTooltipComponent>;

export const Positions: Story = {
  render: () => ({
    moduleMetadata: {
      imports: [IvButtonComponent, IvTooltipDirective],
    },
    template: `
      <div class="flex flex-wrap items-center justify-center gap-4 p-16">
        <iv-button text="Top" appearance="outline" ivTooltip="Tooltip on top" tooltipPosition="top" />
        <iv-button text="Right" appearance="outline" ivTooltip="Tooltip on right" tooltipPosition="right" />
        <iv-button text="Bottom" appearance="outline" ivTooltip="Tooltip on bottom" tooltipPosition="bottom" />
        <iv-button text="Left" appearance="outline" ivTooltip="Tooltip on left" tooltipPosition="left" />
      </div>
    `,
  }),
};

export const InstantAndDisabled: Story = {
  render: () => ({
    moduleMetadata: {
      imports: [IvButtonComponent, IvTooltipDirective],
    },
    template: `
      <div class="flex flex-wrap items-center gap-4 p-12">
        <iv-button
          text="Instant Tooltip"
          ivTooltip="Opens with zero delay on hover or keyboard focus"
          [tooltipShowDelay]="0"
        />
        <iv-button
          text="Disabled Tooltip"
          variant="secondary"
          appearance="outline"
          ivTooltip="You will not see this"
          [tooltipDisabled]="true"
        />
      </div>
    `,
  }),
};
