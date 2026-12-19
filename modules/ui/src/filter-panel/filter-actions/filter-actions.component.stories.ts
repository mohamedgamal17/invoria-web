import type { Meta, StoryObj } from '@storybook/angular';
import { IvButtonComponent } from '../../button';
import { IV_FILTER_PANEL_COMPONENTS, IvFilterActionsComponent } from '../index';
const meta: Meta<IvFilterActionsComponent> = { title: 'UI/Composites/FilterPanel/IvFilterActions', component: IvFilterActionsComponent, tags: ['autodocs'] };
export default meta;
export const Default: StoryObj<IvFilterActionsComponent> = { render: () => ({ moduleMetadata: { imports: [...IV_FILTER_PANEL_COMPONENTS, IvButtonComponent] }, template: `<iv-filter-panel><iv-filter-actions><iv-button size="sm">Apply</iv-button></iv-filter-actions></iv-filter-panel>` }) };
