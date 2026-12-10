import type { Meta, StoryObj } from '@storybook/angular';
import { Layers } from 'lucide-angular';
import { IvTabListComponent } from '../tab-list';
import { IvTabPanelComponent } from '../tab-panel';
import { IvTabsComponent } from '../tabs';
import { IvTabComponent } from './tab.component';

const meta: Meta<IvTabComponent> = {
  title: 'UI/Tabs/IvTab',
  component: IvTabComponent,
  tags: ['autodocs'],
  args: {
    value: 'items',
    badge: 3,
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<IvTabComponent>;

export const Default: Story = {
  render: (args) => ({
    props: { ...args, layersIcon: Layers },
    moduleMetadata: {
      imports: [IvTabsComponent, IvTabListComponent, IvTabPanelComponent],
    },
    template: `
      <iv-tabs [value]="'items'">
        <iv-tab-list>
          <iv-tab [value]="value" [icon]="layersIcon" [badge]="badge" [disabled]="disabled">
            Items
          </iv-tab>
          <iv-tab value="summary">Summary</iv-tab>
        </iv-tab-list>
        <iv-tab-panel value="items">Items content</iv-tab-panel>
        <iv-tab-panel value="summary">Summary content</iv-tab-panel>
      </iv-tabs>
    `,
  }),
};
