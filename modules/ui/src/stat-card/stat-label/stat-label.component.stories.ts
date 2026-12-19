import type { Meta, StoryObj } from '@storybook/angular';
import { IV_STAT_CARD_COMPONENTS, IvStatLabelComponent } from '../index';
const meta: Meta<IvStatLabelComponent> = { title: 'UI/Composites/StatCard/IvStatLabel', component: IvStatLabelComponent, tags: ['autodocs'] };
export default meta;
export const Default: StoryObj<IvStatLabelComponent> = { render: () => ({ moduleMetadata: { imports: [...IV_STAT_CARD_COMPONENTS] }, template: `<iv-stat-card><iv-stat-label>Orders</iv-stat-label></iv-stat-card>` }) };
