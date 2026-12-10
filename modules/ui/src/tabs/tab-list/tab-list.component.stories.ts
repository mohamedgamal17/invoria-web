import type { Meta, StoryObj } from '@storybook/angular';
import { IvTabComponent } from '../tab';
import { IvTabPanelComponent } from '../tab-panel';
import { IvTabsComponent } from '../tabs';
import { IvTabListComponent } from './tab-list.component';

const meta: Meta<IvTabListComponent> = {
  title: 'UI/Tabs/IvTabList',
  component: IvTabListComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvTabListComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: {
      imports: [IvTabsComponent, IvTabComponent, IvTabPanelComponent],
    },
    template: `
      <iv-tabs value="first">
        <iv-tab-list ariaLabel="Sample sections">
          <iv-tab value="first">First</iv-tab>
          <iv-tab value="second">Second</iv-tab>
          <iv-tab value="third">Third</iv-tab>
        </iv-tab-list>
        <iv-tab-panel value="first">First tab content</iv-tab-panel>
        <iv-tab-panel value="second">Second tab content</iv-tab-panel>
        <iv-tab-panel value="third">Third tab content</iv-tab-panel>
      </iv-tabs>
    `,
  }),
};
