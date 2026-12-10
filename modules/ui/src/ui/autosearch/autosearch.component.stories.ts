import type { Meta, StoryObj } from '@storybook/angular';
import { AutosearchComponent } from './autosearch.component';

interface ItemOption {
  id: string;
  name: string;
  sku?: string;
}

const sampleItems: ItemOption[] = [
  { id: 'item_1', name: 'Logitech MX Master 3S', sku: 'LOG-MX3S' },
  { id: 'item_2', name: 'Keychron K2 Mechanical Keyboard', sku: 'KEY-K2' },
  { id: 'item_3', name: 'Dell UltraSharp 27" 4K Monitor', sku: 'DEL-U27' },
  { id: 'item_4', name: 'CalDigit TS4 Thunderbolt Dock', sku: 'CAL-TS4' },
];

const meta: Meta<AutosearchComponent<ItemOption>> = {
  title: 'UI/Autosearch',
  component: AutosearchComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<AutosearchComponent<ItemOption>>;

export const DefaultEmpty: Story = {
  args: {
    controlName: 'productSearch',
    placeholder: 'Search product by name or SKU...',
    suggestions: sampleItems,
    field: 'name',
    dataKey: 'id',
    disabled: false,
  },
};

export const WithSelectedValue: Story = {
  args: {
    controlName: 'productSearch',
    selected: sampleItems[0],
    placeholder: 'Search product...',
    suggestions: sampleItems,
    field: 'name',
    dataKey: 'id',
    disabled: false,
  },
};

export const LocalRowSearch: Story = {
  args: {
    controlName: 'rowSearch',
    placeholder: 'Search rows by name or SKU...',
    suggestions: sampleItems,
    localFilter: true,
    searchFields: ['name', 'sku'],
    field: 'name',
    dataKey: 'id',
    disabled: false,
  },
};

export const MultipleSelection: Story = {
  args: {
    controlName: 'multiProductSearch',
    placeholder: 'Select one or more items...',
    suggestions: sampleItems,
    multiple: true,
    localFilter: true,
    searchFields: ['name', 'sku'],
    selectedItems: [sampleItems[0], sampleItems[2]],
    field: 'name',
    dataKey: 'id',
    disabled: false,
  },
};

export const Disabled: Story = {
  args: {
    controlName: 'productSearch',
    selected: sampleItems[1],
    disabled: true,
    suggestions: [],
    field: 'name',
    dataKey: 'id',
  },
};
