import type { Meta, StoryObj } from '@storybook/angular';
import { IvAutocompleteComponent } from './autocomplete.component';
import {
  IvAutocompleteEmptyComponent,
  IvAutocompleteLoadingComponent,
  IvAutocompleteSelectedComponent,
} from '../index';
import { IvOptionComponent } from '../../listbox';

interface SampleEntity {
  readonly id: string;
  readonly name: string;
  readonly category: string;
}

const SAMPLE_ENTITIES: readonly SampleEntity[] = [
  { id: '1', name: 'Acme Retail Group', category: 'Enterprise' },
  { id: '2', name: 'Nile Valley Traders', category: 'Wholesale' },
  { id: '3', name: 'Cairo Express Mart', category: 'Retail' },
  { id: '4', name: 'Delta Logistics Co.', category: 'Distribution' },
];

const meta: Meta<IvAutocompleteComponent<SampleEntity>> = {
  title: 'UI/Forms/IvAutocomplete',
  component: IvAutocompleteComponent,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
    },
    multiple: { control: 'boolean' },
    loading: { control: 'boolean' },
    disabled: { control: 'boolean' },
    clearable: { control: 'boolean' },
  },
  args: {
    multiple: false,
    placeholder: 'Search customer...',
    size: 'md',
    loading: false,
    disabled: false,
    clearable: true,
  },
};

export default meta;
type Story = StoryObj<IvAutocompleteComponent<SampleEntity>>;

const autocompleteImports = [
  IvAutocompleteComponent,
  IvAutocompleteSelectedComponent,
  IvAutocompleteEmptyComponent,
  IvAutocompleteLoadingComponent,
  IvOptionComponent,
];

export const Default: Story = {
  render: (args) => ({
    props: { ...args, entities: SAMPLE_ENTITIES },
    moduleMetadata: { imports: autocompleteImports },
    template: `
      <div class="max-w-md">
        <iv-autocomplete
          [multiple]="multiple"
          [size]="size"
          [loading]="loading"
          [disabled]="disabled"
          [clearable]="clearable"
          [placeholder]="placeholder"
        >
          @for (entity of entities; track entity.id) {
            <iv-option [value]="entity">{{ entity.name }}</iv-option>
          }
        </iv-autocomplete>
      </div>
    `,
  }),
};

export const SingleSelectedBox: Story = {
  args: {
    value: SAMPLE_ENTITIES[0],
  },
  render: (args) => ({
    props: { ...args, entities: SAMPLE_ENTITIES },
    moduleMetadata: { imports: autocompleteImports },
    template: `
      <div class="max-w-md">
        <iv-autocomplete
          [multiple]="multiple"
          [size]="size"
          [loading]="loading"
          [disabled]="disabled"
          [clearable]="clearable"
          [placeholder]="placeholder"
        >
          @for (entity of entities; track entity.id) {
            <iv-option [value]="entity">{{ entity.name }}</iv-option>
          }
        </iv-autocomplete>
      </div>
    `,
  }),
};

export const MultipleSelection: Story = {
  args: {
    multiple: true,
    value: [SAMPLE_ENTITIES[0], SAMPLE_ENTITIES[2]],
    placeholder: 'Search and add customers...',
  },
  render: (args) => ({
    props: { ...args, entities: SAMPLE_ENTITIES },
    moduleMetadata: { imports: autocompleteImports },
    template: `
      <div class="max-w-md">
        <iv-autocomplete
          [multiple]="multiple"
          [size]="size"
          [loading]="loading"
          [disabled]="disabled"
          [clearable]="clearable"
          [placeholder]="placeholder"
        >
          @for (entity of entities; track entity.id) {
            <iv-option [value]="entity">{{ entity.name }}</iv-option>
          }
        </iv-autocomplete>
      </div>
    `,
  }),
};

export const CustomItemTemplate: Story = {
  args: {
    value: SAMPLE_ENTITIES[0],
  },
  render: (args) => ({
    props: { ...args, entities: SAMPLE_ENTITIES },
    moduleMetadata: { imports: autocompleteImports },
    template: `
      <div class="max-w-md">
        <iv-autocomplete
          [multiple]="multiple"
          [size]="size"
          [loading]="loading"
          [disabled]="disabled"
          [clearable]="clearable"
          [placeholder]="placeholder"
        >
          <iv-autocomplete-selected>
            <div class="flex items-center justify-between gap-2 w-full">
              <span class="font-medium truncate">{{ value?.name }}</span>
              @if (value?.category) {
                <span class="text-xs text-muted-foreground shrink-0">{{ value?.category }}</span>
              }
            </div>
          </iv-autocomplete-selected>
          @for (entity of entities; track entity.id) {
            <iv-option [value]="entity">
              <div class="flex items-center justify-between gap-3 w-full">
                <span class="font-medium">{{ entity.name }}</span>
                <span class="text-xs text-muted-foreground">{{ entity.category }}</span>
              </div>
            </iv-option>
          }
        </iv-autocomplete>
      </div>
    `,
  }),
};

export const MultipleWithCustomItemView: Story = {
  args: {
    multiple: true,
    value: [SAMPLE_ENTITIES[0], SAMPLE_ENTITIES[1]],
  },
  render: (args) => ({
    props: { ...args, entities: SAMPLE_ENTITIES },
    moduleMetadata: { imports: autocompleteImports },
    template: `
      <div class="max-w-md">
        <iv-autocomplete
          [multiple]="multiple"
          [size]="size"
          [loading]="loading"
          [disabled]="disabled"
          [clearable]="clearable"
          [placeholder]="placeholder"
        >
          @for (entity of entities; track entity.id) {
            <iv-option [value]="entity">
              <div class="flex items-center justify-between gap-3 w-full">
                <div class="flex flex-col min-w-0">
                  <span class="font-medium truncate">{{ entity.name }}</span>
                  <span class="text-xs text-muted-foreground">{{ entity.category }}</span>
                </div>
              </div>
            </iv-option>
          }
        </iv-autocomplete>
      </div>
    `,
  }),
};

export const EmptyAndLoading: Story = {
  render: () => ({
    moduleMetadata: { imports: autocompleteImports },
    template: `
      <div class="flex flex-col gap-4 max-w-md">
        <iv-autocomplete [loading]="true" placeholder="Searching server...">
          <iv-autocomplete-loading>Searching server...</iv-autocomplete-loading>
        </iv-autocomplete>
        <iv-autocomplete placeholder="No results...">
          <iv-autocomplete-empty>No matching suppliers found.</iv-autocomplete-empty>
        </iv-autocomplete>
      </div>
    `,
  }),
};
