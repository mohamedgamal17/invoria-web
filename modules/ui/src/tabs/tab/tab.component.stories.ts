import type { Meta, StoryObj } from '@storybook/angular';
import { Layers, LucideAngularModule } from 'lucide-angular';
import { IvTabListComponent } from '../tab-list';
import { IvTabPanelComponent } from '../tab-panel';
import { IvTabsComponent } from '../tabs';
import { IvTabBadgeComponent } from '../tab-badge';
import { IvTabIconComponent } from '../tab-icon';
import { IvTabLabelComponent } from '../tab-label';
import { IvTabComponent } from './tab.component';

const meta: Meta<IvTabComponent> = {
  title: 'UI/Tabs/IvTab',
  component: IvTabComponent,
  tags: ['autodocs'],
  args: {
    value: 'items',
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<IvTabComponent>;

export const Default: Story = {
  render: (args) => ({
    props: { ...args, layersIcon: Layers },
    moduleMetadata: {
      imports: [
        LucideAngularModule,
        IvTabsComponent,
        IvTabListComponent,
        IvTabPanelComponent,
        IvTabComponent,
        IvTabIconComponent,
        IvTabLabelComponent,
        IvTabBadgeComponent,
      ],
    },
    template: `
      <iv-tabs [value]="'items'">
        <iv-tab-list>
          <iv-tab [value]="value" [disabled]="disabled">
            <iv-tab-icon><lucide-icon [img]="layersIcon" [size]="15" /></iv-tab-icon>
            <iv-tab-label>Items</iv-tab-label>
            <iv-tab-badge>3</iv-tab-badge>
          </iv-tab>
          <iv-tab value="summary">
            <iv-tab-label>Summary</iv-tab-label>
          </iv-tab>
        </iv-tab-list>
        <iv-tab-panel value="items">Items content</iv-tab-panel>
        <iv-tab-panel value="summary">Summary content</iv-tab-panel>
      </iv-tabs>
    `,
  }),
};
