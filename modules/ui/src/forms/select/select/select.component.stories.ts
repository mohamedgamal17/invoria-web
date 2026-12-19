import type { Meta, StoryObj } from '@storybook/angular';
import { Building2, Globe, LucideAngularModule, Mail, Map, Package, Shield, User } from 'lucide-angular';
import { IvOptionComponent } from '../../listbox';
import {
  IvSelectComponent,
  IvSelectDropdownIconComponent,
  IvSelectEmptyComponent,
  IvSelectPlaceholderComponent,
  IvSelectValueComponent,
} from '../index';

interface SampleOption {
  readonly label: string;
  readonly value: string;
  readonly description: string;
  readonly icon: typeof Building2;
  readonly disabled: boolean;
}

const SAMPLE_OPTIONS: readonly SampleOption[] = [
  {
    label: 'Cairo Warehouse',
    value: 'cairo',
    description: 'Main distribution hub',
    icon: Building2,
    disabled: false,
  },
  {
    label: 'Alexandria Port',
    value: 'alex',
    description: 'Coastal fulfillment',
    icon: Globe,
    disabled: false,
  },
  {
    label: 'Giza Retail Store',
    value: 'giza',
    description: 'Flagship branch',
    icon: Package,
    disabled: false,
  },
  {
    label: 'Mansoura Depot',
    value: 'mansoura',
    description: 'Delta regional center',
    icon: User,
    disabled: false,
  },
  {
    label: 'Aswan Hub (Maintenance)',
    value: 'aswan',
    description: 'Temporarily unavailable',
    icon: Shield,
    disabled: true,
  },
  {
    label: 'Support Desk',
    value: 'support',
    description: 'Customer support',
    icon: Mail,
    disabled: false,
  },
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
  },
  args: {
    value: null,
    multiple: false,
    size: 'md',
    placeholder: 'Select a warehouse...',
    clearable: true,
    disabled: false,
    readonly: false,
    loading: false,
    valid: null,
  },
};

export default meta;
type Story = StoryObj<IvSelectComponent<string>>;

const selectImports = [
  LucideAngularModule,
  IvSelectComponent,
  IvOptionComponent,
  IvSelectPlaceholderComponent,
  IvSelectValueComponent,
  IvSelectEmptyComponent,
  IvSelectDropdownIconComponent,
];

export const Default: Story = {
  render: (args) => ({
    props: { ...args, options: SAMPLE_OPTIONS },
    moduleMetadata: { imports: selectImports },
    template: `
      <div class="max-w-md">
        <iv-select
          [multiple]="multiple"
          [size]="size"
          [value]="value"
          [clearable]="clearable"
          [disabled]="disabled"
          [readonly]="readonly"
          [loading]="loading"
          [valid]="valid"
        >
          <iv-select-placeholder>{{ placeholder }}</iv-select-placeholder>
          @for (option of options; track option.value) {
            <iv-option [value]="option.value" [disabled]="option.disabled">
              {{ option.label }}
            </iv-option>
          }
        </iv-select>
      </div>
    `,
  }),
};

export const Multiple: Story = {
  args: {
    multiple: true,
    value: ['cairo', 'alex'],
    placeholder: 'Select warehouses...',
  },
  render: (args) => ({
    props: { ...args, options: SAMPLE_OPTIONS },
    moduleMetadata: { imports: selectImports },
    template: `
      <div class="max-w-md">
        <iv-select
          [multiple]="multiple"
          [size]="size"
          [value]="value"
          [clearable]="clearable"
          [disabled]="disabled"
          [readonly]="readonly"
          [loading]="loading"
          [valid]="valid"
        >
          <iv-select-placeholder>{{ placeholder }}</iv-select-placeholder>
          @for (option of options; track option.value) {
            <iv-option [value]="option.value" [disabled]="option.disabled">
              {{ option.label }}
            </iv-option>
          }
        </iv-select>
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
    props: { ...args, options: SAMPLE_OPTIONS },
    moduleMetadata: { imports: selectImports },
    template: `
      <div class="w-56">
        <iv-select
          [multiple]="multiple"
          [size]="size"
          [value]="value"
          [clearable]="clearable"
          [disabled]="disabled"
          [readonly]="readonly"
          [loading]="loading"
          [valid]="valid"
        >
          <iv-select-placeholder>{{ placeholder }}</iv-select-placeholder>
          @for (option of options; track option.value) {
            <iv-option [value]="option.value" [disabled]="option.disabled">
              {{ option.label }}
            </iv-option>
          }
        </iv-select>
      </div>
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    props: { options: SAMPLE_OPTIONS },
    moduleMetadata: { imports: selectImports },
    template: `
      <div class="flex flex-col gap-3 max-w-sm">
        <iv-select size="xs">
          <iv-select-placeholder>Extra small (xs)</iv-select-placeholder>
          @for (option of options; track option.value) {
            <iv-option [value]="option.value" [disabled]="option.disabled">{{ option.label }}</iv-option>
          }
        </iv-select>
        <iv-select size="sm">
          <iv-select-placeholder>Small (sm)</iv-select-placeholder>
          @for (option of options; track option.value) {
            <iv-option [value]="option.value" [disabled]="option.disabled">{{ option.label }}</iv-option>
          }
        </iv-select>
        <iv-select size="md">
          <iv-select-placeholder>Medium (md)</iv-select-placeholder>
          @for (option of options; track option.value) {
            <iv-option [value]="option.value" [disabled]="option.disabled">{{ option.label }}</iv-option>
          }
        </iv-select>
        <iv-select size="lg">
          <iv-select-placeholder>Large (lg)</iv-select-placeholder>
          @for (option of options; track option.value) {
            <iv-option [value]="option.value" [disabled]="option.disabled">{{ option.label }}</iv-option>
          }
        </iv-select>
        <iv-select size="xl">
          <iv-select-placeholder>Extra large (xl)</iv-select-placeholder>
          @for (option of options; track option.value) {
            <iv-option [value]="option.value" [disabled]="option.disabled">{{ option.label }}</iv-option>
          }
        </iv-select>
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
    moduleMetadata: { imports: selectImports },
    template: `
      <div class="max-w-sm">
        <iv-select [multiple]="true" [(value)]="selectedValues">
          <iv-select-placeholder>Custom templates...</iv-select-placeholder>
          <iv-select-value>
            <span class="text-xs font-semibold text-primary">
              {{ selectedValues.length }} locations chosen
            </span>
          </iv-select-value>
          @for (option of options; track option.value) {
            <iv-option [value]="option.value" [disabled]="option.disabled">
              <div class="flex items-center gap-2 w-full">
                <lucide-icon [img]="option.icon" [size]="15" />
                <span class="font-medium">{{ option.label }}</span>
              </div>
            </iv-option>
          }
        </iv-select>
      </div>
    `,
  }),
};

export const ValidationStates: Story = {
  render: () => ({
    props: { options: SAMPLE_OPTIONS },
    moduleMetadata: { imports: selectImports },
    template: `
      <div class="flex flex-col gap-3 max-w-sm">
        <iv-select value="cairo" [valid]="true">
          <iv-select-placeholder>Select a warehouse...</iv-select-placeholder>
          @for (option of options; track option.value) {
            <iv-option [value]="option.value" [disabled]="option.disabled">{{ option.label }}</iv-option>
          }
        </iv-select>
        <iv-select [valid]="false">
          <iv-select-placeholder>Required field</iv-select-placeholder>
          @for (option of options; track option.value) {
            <iv-option [value]="option.value" [disabled]="option.disabled">{{ option.label }}</iv-option>
          }
        </iv-select>
      </div>
    `,
  }),
};

export const DisabledAndLoading: Story = {
  render: () => ({
    props: { options: SAMPLE_OPTIONS },
    moduleMetadata: { imports: selectImports },
    template: `
      <div class="flex flex-col gap-3 max-w-sm">
        <iv-select value="cairo" [disabled]="true">
          <iv-select-placeholder>Select a warehouse...</iv-select-placeholder>
          @for (option of options; track option.value) {
            <iv-option [value]="option.value" [disabled]="option.disabled">{{ option.label }}</iv-option>
          }
        </iv-select>
        <iv-select value="alex" [readonly]="true">
          <iv-select-placeholder>Select a warehouse...</iv-select-placeholder>
          @for (option of options; track option.value) {
            <iv-option [value]="option.value" [disabled]="option.disabled">{{ option.label }}</iv-option>
          }
        </iv-select>
        <iv-select [loading]="true">
          <iv-select-placeholder>Loading options...</iv-select-placeholder>
          @for (option of options; track option.value) {
            <iv-option [value]="option.value" [disabled]="option.disabled">{{ option.label }}</iv-option>
          }
        </iv-select>
      </div>
    `,
  }),
};

export const EmptyState: Story = {
  render: () => ({
    moduleMetadata: { imports: selectImports },
    template: `
      <div class="max-w-sm">
        <iv-select>
          <iv-select-placeholder>Select a warehouse...</iv-select-placeholder>
          <iv-select-empty>No warehouses found</iv-select-empty>
        </iv-select>
      </div>
    `,
  }),
};

export const CustomDropdownIcon: Story = {
  render: () => ({
    props: {
      options: SAMPLE_OPTIONS,
      mapIcon: Map,
    },
    moduleMetadata: { imports: selectImports },
    template: `
      <div class="flex flex-col gap-4 max-w-sm">
        <iv-select>
          <iv-select-placeholder>Select location (Map icon)...</iv-select-placeholder>
          <iv-select-dropdown-icon>
            <lucide-icon [img]="mapIcon" [size]="15" />
          </iv-select-dropdown-icon>
          @for (option of options; track option.value) {
            <iv-option [value]="option.value" [disabled]="option.disabled">{{ option.label }}</iv-option>
          }
        </iv-select>
        <iv-select>
          <iv-select-placeholder>Custom dropdown icon...</iv-select-placeholder>
          <iv-select-dropdown-icon>
            <span class="text-xs font-semibold text-primary">▼</span>
          </iv-select-dropdown-icon>
          @for (option of options; track option.value) {
            <iv-option [value]="option.value" [disabled]="option.disabled">{{ option.label }}</iv-option>
          }
        </iv-select>
      </div>
    `,
  }),
};
