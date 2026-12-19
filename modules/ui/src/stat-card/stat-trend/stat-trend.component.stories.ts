import type { Meta, StoryObj } from '@storybook/angular';
import { IV_STAT_CARD_COMPONENTS, IvStatTrendComponent } from '../index';
const meta: Meta<IvStatTrendComponent> = { title: 'UI/Composites/StatCard/IvStatTrend', component: IvStatTrendComponent, tags: ['autodocs'] };
export default meta;
export const Default: StoryObj<IvStatTrendComponent> = { render: () => ({ moduleMetadata: { imports: [...IV_STAT_CARD_COMPONENTS] }, template: `<iv-stat-card><iv-stat-trend>+5% today</iv-stat-trend></iv-stat-card>` }) };
