import type { Meta, StoryObj } from '@storybook/angular';
import { IvTabListComponent } from '../tab-list';
import { IvTabComponent } from '../tab';
import { IvTabsComponent } from '../tabs';
import { IvTabPanelComponent } from './tab-panel.component';

const meta: Meta<IvTabPanelComponent> = {
  title: 'UI/Tabs/IvTabPanel',
  component: IvTabPanelComponent,
  tags: ['autodocs'],
  args: {
    value: 'lazy',
  },
};

export default meta;
type Story = StoryObj<IvTabPanelComponent>;

export const LazyPanel: Story = {
  render: () => ({
    moduleMetadata: {
      imports: [IvTabsComponent, IvTabListComponent, IvTabComponent],
    },
    template: `
      <iv-tabs value="eager" [lazy]="true">
        <iv-tab-list>
          <iv-tab value="eager">Eager Tab</iv-tab>
          <iv-tab value="lazy">Lazy Tab</iv-tab>
        </iv-tab-list>
        <iv-tab-panel value="eager">Mounted immediately on load.</iv-tab-panel>
        <iv-tab-panel value="lazy">
          <ng-template #content>
            Mounted only when activated for the first time.
          </ng-template>
        </iv-tab-panel>
      </iv-tabs>
    `,
  }),
};
