import type { Meta, StoryObj } from '@storybook/angular';
import { IV_STAT_CARD_COMPONENTS, IvStatFooterComponent } from '../index';
const meta: Meta<IvStatFooterComponent> = { title: 'UI/Composites/StatCard/IvStatFooter', component: IvStatFooterComponent, tags: ['autodocs'] };
export default meta;
export const Default: StoryObj<IvStatFooterComponent> = { render: () => ({ moduleMetadata: { imports: [...IV_STAT_CARD_COMPONENTS] }, template: `<iv-stat-card><iv-stat-footer>Updated hourly</iv-stat-footer></iv-stat-card>` }) };
