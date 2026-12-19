import type { Meta, StoryObj } from '@storybook/angular';
import { IV_CHART_CARD_COMPONENTS, IvChartEmptyComponent } from '../index';
const meta: Meta<IvChartEmptyComponent> = { title: 'UI/Composites/ChartCard/IvChartEmpty', component: IvChartEmptyComponent, tags: ['autodocs'] };
export default meta;
export const Default: StoryObj<IvChartEmptyComponent> = { render: () => ({ moduleMetadata: { imports: [...IV_CHART_CARD_COMPONENTS] }, template: `<iv-chart-empty>No data yet</iv-chart-empty>` }) };
