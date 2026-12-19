import type { Meta, StoryObj } from '@storybook/angular';
import { IvButtonComponent } from '../../button';
import { IvLabelComponent, IvTextInputComponent } from '../../forms';
import { IV_FILTER_PANEL_COMPONENTS, IvFilterPanelComponent } from '../index';
const meta: Meta<IvFilterPanelComponent> = { title: 'UI/Composites/IvFilterPanel', component: IvFilterPanelComponent, tags: ['autodocs'] };
export default meta;
export const Default: StoryObj<IvFilterPanelComponent> = {
  render: () => ({
    moduleMetadata: { imports: [...IV_FILTER_PANEL_COMPONENTS, IvButtonComponent, IvLabelComponent, IvTextInputComponent] },
    template: `
      <iv-filter-panel>
        <iv-filter-header><strong>Filters</strong></iv-filter-header>
        <iv-filter-fields>
          <div><iv-label htmlFor="filter-name" text="Name" /><iv-text-input domId="filter-name" placeholder="Search..." /></div>
        </iv-filter-fields>
        <iv-filter-actions><iv-button size="sm" appearance="outline">Clear</iv-button></iv-filter-actions>
      </iv-filter-panel>
    `,
  }),
};
