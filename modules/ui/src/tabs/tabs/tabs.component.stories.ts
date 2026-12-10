import type { Meta, StoryObj } from '@storybook/angular';
import { Info, Layers, Receipt } from 'lucide-angular';
import { IvTabListComponent } from '../tab-list';
import { IvTabPanelComponent } from '../tab-panel';
import { IvTabComponent } from '../tab';
import { IvTabsComponent } from './tabs.component';

const meta: Meta<IvTabsComponent> = {
  title: 'UI/Tabs/IvTabs',
  component: IvTabsComponent,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['underline', 'pills', 'enclosed'],
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
    },
    lazy: { control: 'boolean' },
    keepAlive: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
  },
  args: {
    value: 'overview',
    variant: 'underline',
    size: 'md',
    lazy: false,
    keepAlive: true,
    fullWidth: false,
  },
};

export default meta;
type Story = StoryObj<IvTabsComponent>;

export const Default: Story = {
  render: (args) => ({
    props: { ...args, infoIcon: Info, layersIcon: Layers, receiptIcon: Receipt },
    moduleMetadata: {
      imports: [IvTabListComponent, IvTabComponent, IvTabPanelComponent],
    },
    template: `
      <iv-tabs
        [value]="value"
        [variant]="variant"
        [size]="size"
        [lazy]="lazy"
        [keepAlive]="keepAlive"
        [fullWidth]="fullWidth"
      >
        <iv-tab-list>
          <iv-tab value="overview" [icon]="infoIcon">Overview</iv-tab>
          <iv-tab value="items" [icon]="layersIcon" [badge]="6">Line Items</iv-tab>
          <iv-tab value="payments" [icon]="receiptIcon">Payments</iv-tab>
          <iv-tab value="archived" [disabled]="true">Archived</iv-tab>
        </iv-tab-list>
        <iv-tab-panel value="overview">Overview panel content.</iv-tab-panel>
        <iv-tab-panel value="items">Six line items loaded here.</iv-tab-panel>
        <iv-tab-panel value="payments">Payment history and settlement records.</iv-tab-panel>
        <iv-tab-panel value="archived">Disabled content.</iv-tab-panel>
      </iv-tabs>
    `,
  }),
};

export const PillsVariant: Story = {
  args: {
    variant: 'pills',
    value: 'details',
  },
  render: (args) => ({
    props: args,
    moduleMetadata: {
      imports: [IvTabListComponent, IvTabComponent, IvTabPanelComponent],
    },
    template: `
      <iv-tabs [value]="value" [variant]="variant">
        <iv-tab-list>
          <iv-tab value="details">Details</iv-tab>
          <iv-tab value="history">History</iv-tab>
        </iv-tab-list>
        <iv-tab-panel value="details">Details tab panel.</iv-tab-panel>
        <iv-tab-panel value="history">History tab panel.</iv-tab-panel>
      </iv-tabs>
    `,
  }),
};
