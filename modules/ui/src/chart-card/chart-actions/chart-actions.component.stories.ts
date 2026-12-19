import type { Meta, StoryObj } from '@storybook/angular';
import { IvButtonComponent } from '../../button';
import { IV_CHART_CARD_COMPONENTS, IvChartActionsComponent } from '../index';
const meta: Meta<IvChartActionsComponent> = { title: 'UI/Composites/ChartCard/IvChartActions', component: IvChartActionsComponent, tags: ['autodocs'] };
export default meta;
export const Default: StoryObj<IvChartActionsComponent> = { render: () => ({ moduleMetadata: { imports: [...IV_CHART_CARD_COMPONENTS, IvButtonComponent] }, template: `<iv-chart-actions><iv-button size="xs">Export</iv-button></iv-chart-actions>` }) };
