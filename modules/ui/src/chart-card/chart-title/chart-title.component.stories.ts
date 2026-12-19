import type { Meta, StoryObj } from '@storybook/angular';
import { IV_CHART_CARD_COMPONENTS, IvChartTitleComponent } from '../index';
const meta: Meta<IvChartTitleComponent> = { title: 'UI/Composites/ChartCard/IvChartTitle', component: IvChartTitleComponent, tags: ['autodocs'] };
export default meta;
export const Default: StoryObj<IvChartTitleComponent> = { render: () => ({ moduleMetadata: { imports: [...IV_CHART_CARD_COMPONENTS] }, template: `<iv-chart-title>Orders Over Time</iv-chart-title>` }) };
