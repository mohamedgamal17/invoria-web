import type { Meta, StoryObj } from '@storybook/angular';
import { IV_CHART_CARD_COMPONENTS, IvChartHeaderComponent } from '../index';
const meta: Meta<IvChartHeaderComponent> = { title: 'UI/Composites/ChartCard/IvChartHeader', component: IvChartHeaderComponent, tags: ['autodocs'] };
export default meta;
export const Default: StoryObj<IvChartHeaderComponent> = { render: () => ({ moduleMetadata: { imports: [...IV_CHART_CARD_COMPONENTS] }, template: `<iv-chart-header><iv-chart-title>Sales</iv-chart-title></iv-chart-header>` }) };
