import type { Meta, StoryObj } from '@storybook/angular';
import { IV_FILTER_PANEL_COMPONENTS, IvFilterFieldsComponent } from '../index';
const meta: Meta<IvFilterFieldsComponent> = { title: 'UI/Composites/FilterPanel/IvFilterFields', component: IvFilterFieldsComponent, tags: ['autodocs'] };
export default meta;
export const Default: StoryObj<IvFilterFieldsComponent> = { render: () => ({ moduleMetadata: { imports: [...IV_FILTER_PANEL_COMPONENTS] }, template: `<iv-filter-panel><iv-filter-fields><span>Field slot</span></iv-filter-fields></iv-filter-panel>` }) };
