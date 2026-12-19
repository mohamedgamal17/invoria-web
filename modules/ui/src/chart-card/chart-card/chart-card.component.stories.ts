import type { Meta, StoryObj } from '@storybook/angular';
import { IvButtonComponent } from '../../button';
import { IV_CHART_CARD_COMPONENTS, IvChartCardComponent } from '../index';
const meta: Meta<IvChartCardComponent> = { title: 'UI/Composites/IvChartCard', component: IvChartCardComponent, tags: ['autodocs'], args: { options: null, loading: false, heightClass: 'h-72' } };
export default meta;
export const Default: StoryObj<IvChartCardComponent> = {
  render: (args) => ({
    props: args,
    moduleMetadata: { imports: [...IV_CHART_CARD_COMPONENTS, IvButtonComponent] },
    template: `
      <iv-chart-card [options]="options" [loading]="loading" [heightClass]="heightClass">
        <iv-chart-header>
          <iv-chart-title>Revenue</iv-chart-title>
          <iv-chart-description>Last 30 days</iv-chart-description>
          <iv-chart-actions><iv-button size="xs" appearance="outline">Monthly</iv-button></iv-chart-actions>
        </iv-chart-header>
        <iv-chart-empty>No chart data available yet.</iv-chart-empty>
      </iv-chart-card>
    `,
  }),
};
