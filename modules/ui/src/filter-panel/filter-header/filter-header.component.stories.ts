import type { Meta, StoryObj } from '@storybook/angular';
import { IV_FILTER_PANEL_COMPONENTS, IvFilterHeaderComponent } from '../index';
const meta: Meta<IvFilterHeaderComponent> = { title: 'UI/Composites/FilterPanel/IvFilterHeader', component: IvFilterHeaderComponent, tags: ['autodocs'] };
export default meta;
export const Default: StoryObj<IvFilterHeaderComponent> = { render: () => ({ moduleMetadata: { imports: [...IV_FILTER_PANEL_COMPONENTS] }, template: `<iv-filter-panel><iv-filter-header>Filters</iv-filter-header></iv-filter-panel>` }) };
