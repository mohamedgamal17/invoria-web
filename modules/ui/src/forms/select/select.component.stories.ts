import type { Meta, StoryObj } from '@storybook/angular';
import { Building2, Globe, Mail, Map, Package, Shield, User } from 'lucide-angular';
import { IvSelectComponent, type IvSelectOption } from './index';

const SAMPLE_OPTIONS: readonly IvSelectOption<string>[] = [
  {
    label: 'Cairo Warehouse',
    value: 'cairo',
    description: 'Main distribution hub',
    icon: Building2,
  },
  { label: 'Alexandria Port', value: 'alex', description: 'Coastal fulfillment', icon: Globe },
  { label: 'Giza Retail Store', value: 'giza', description: 'Flagship branch', icon: Package },
  { label: 'Mansoura Depot', value: 'mansoura', description: 'Delta regional center', icon: User },
  { label: 'Aswan Hub (Maintenance)', value: 'aswan', disabled: true, icon: Shield },
  { label: 'Support Desk', value: 'support', icon: Mail },
];

const meta: Meta<IvSelectComponent<string>> = {
  title: 'UI/Forms/IvSelect',
  component: IvSelectComponent,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
    },
    valid: {
      control: { type: 'select' },
      options: [null, true, false],
    },
    multiple: { control: 'boolean' },
    clearable: { control: 'boolean' },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    loading: { control: 'boolean' },
    placeholder: { control: 'text' },
    selectedItemsLabel: { control: 'text' },
  },
  args: {
    options: SAMPLE_OPTIONS,
    value: null,
    multiple: false,
    size: 'md',
    placeholder: 'Select a warehouse...',
    clearable: true,
    disabled: false,
    readonly: false,
    loading: false,
    valid: null,
    selectedItemsLabel: '{0} selected',
  },
};

export default meta;
type Story = StoryObj<IvSelectComponent<string>>;

export const Default: Story = {};

export const Multiple: Story = {
  args: {
    multiple: true,
    value: ['cairo', 'alex'],
    placeholder: 'Select warehouses...',
  },
  render: (args) => ({
    props: args,
    template: `
      <div class="max-w-md">
        <iv-select
          [options]="options"
          [multiple]="multiple"
          [value]="value"
          [placeholder]="placeholder"
          [clearable]="clearable"
          [selectedItemsLabel]="selectedItemsLabel"
        />
      </div>
    `,
  }),
};

export const MultipleOverflow: Story = {
  args: {
    multiple: true,
    value: ['cairo', 'alex', 'giza', 'mansoura'],
    placeholder: 'Select warehouses...',
  },
  render: (args) => ({
    props: args,
    template: `
      <div class="w-56">
        <iv-select
          [options]="options"
          [multiple]="multiple"
          [value]="value"
          [placeholder]="placeholder"
          [clearable]="clearable"
          [selectedItemsLabel]="selectedItemsLabel"
        />
      </div>
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    props: { options: SAMPLE_OPTIONS },
    template: `
      <div class="flex flex-col gap-3 max-w-sm">
        <iv-select size="xs" [options]="options" placeholder="Extra small (xs)" />
        <iv-select size="sm" [options]="options" placeholder="Small (sm)" />
        <iv-select size="md" [options]="options" placeholder="Medium (md)" />
        <iv-select size="lg" [options]="options" placeholder="Large (lg)" />
        <iv-select size="xl" [options]="options" placeholder="Extra large (xl)" />
      </div>
    `,
  }),
};

export const CustomTemplates: Story = {
  render: () => ({
    props: {
      options: SAMPLE_OPTIONS,
      selectedValues: ['cairo', 'alex'],
    },
    template: `
      <div class="max-w-sm">
        <iv-select
          [options]="options"
          [multiple]="true"
          [(value)]="selectedValues"
          placeholder="Custom templates..."
        >
          <ng-template #option let-optionItem let-isSelected="selected">
            <div class="flex items-center justify-between w-full px-3 py-2 text-sm">
              <div>
                <div class="font-medium text-foreground">{{ optionItem.label }}</div>
                @if (optionItem.description) {
                  <div class="text-xs text-muted-foreground">{{ optionItem.description }}</div>
                }
              </div>
              <span class="text-xs font-medium text-primary">
                {{ isSelected ? 'Selected' : 'Select' }}
              </span>
            </div>
          </ng-template>

          <ng-template #selectedSummary let-totalCount>
            <span class="text-xs font-semibold text-primary">
              {{ totalCount }} locations chosen
            </span>
          </ng-template>
        </iv-select>
      </div>
    `,
  }),
};

export const ValidationStates: Story = {
  render: () => ({
    props: { options: SAMPLE_OPTIONS },
    template: `
      <div class="flex flex-col gap-3 max-w-sm">
        <iv-select [options]="options" value="cairo" [valid]="true" />
        <iv-select [options]="options" [valid]="false" placeholder="Required field" />
      </div>
    `,
  }),
};

export const DisabledAndLoading: Story = {
  render: () => ({
    props: { options: SAMPLE_OPTIONS },
    template: `
      <div class="flex flex-col gap-3 max-w-sm">
        <iv-select [options]="options" value="cairo" [disabled]="true" />
        <iv-select [options]="options" [readonly]="true" value="alex" />
        <iv-select [options]="options" [loading]="true" placeholder="Loading options..." />
      </div>
    `,
  }),
};

export const EmptyState: Story = {
  args: {
    options: [],
    emptyMessage: 'No warehouses found',
  },
};

export const CustomDropdownIcon: Story = {
  render: () => ({
    props: {
      options: SAMPLE_OPTIONS,
      mapIcon: Map,
    },
    template: `
      <div class="flex flex-col gap-4 max-w-sm">
        <iv-select
          [options]="options"
          [dropdownIcon]="mapIcon"
          placeholder="Select location (Map icon)..."
        />
        <iv-select [options]="options" placeholder="Custom #dropdownIcon template...">
          <ng-template #dropdownIcon let-isOpen="open">
            <span class="text-xs font-semibold text-primary">
              {{ isOpen ? '▲' : '▼' }}
            </span>
          </ng-template>
        </iv-select>
      </div>
    `,
  }),
};
