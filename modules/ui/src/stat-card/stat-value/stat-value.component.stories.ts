import type { Meta, StoryObj } from '@storybook/angular';
import { IV_STAT_CARD_COMPONENTS, IvStatValueComponent } from '../index';
const meta: Meta<IvStatValueComponent> = { title: 'UI/Composites/StatCard/IvStatValue', component: IvStatValueComponent, tags: ['autodocs'] };
export default meta;
export const Default: StoryObj<IvStatValueComponent> = { render: () => ({ moduleMetadata: { imports: [...IV_STAT_CARD_COMPONENTS] }, template: `<iv-stat-card><iv-stat-value>1,240</iv-stat-value></iv-stat-card>` }) };
