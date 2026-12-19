import type { Meta, StoryObj } from '@storybook/angular';
import { IV_CHART_CARD_COMPONENTS, IvChartDescriptionComponent } from '../index';
const meta: Meta<IvChartDescriptionComponent> = { title: 'UI/Composites/ChartCard/IvChartDescription', component: IvChartDescriptionComponent, tags: ['autodocs'] };
export default meta;
export const Default: StoryObj<IvChartDescriptionComponent> = { render: () => ({ moduleMetadata: { imports: [...IV_CHART_CARD_COMPONENTS] }, template: `<iv-chart-description>Daily aggregation</iv-chart-description>` }) };
