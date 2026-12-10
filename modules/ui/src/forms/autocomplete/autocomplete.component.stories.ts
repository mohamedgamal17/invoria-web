import type { Meta, StoryObj } from '@storybook/angular';
import { IvAutocompleteComponent } from './autocomplete.component';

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
    filterMode: {
      control: { type: 'select' },
      options: ['local', 'remote'],
    },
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
    suggestions: SAMPLE_ENTITIES,
    filterMode: 'local',
    multiple: false,
    optionLabel: 'name',
    placeholder: 'Search customer...',
    size: 'md',
    loading: false,
    disabled: false,
    clearable: true,
  },
};

export default meta;
type Story = StoryObj<IvAutocompleteComponent<SampleEntity>>;

export const Default: Story = {};

export const SingleSelectedBox: Story = {
  args: {
    value: SAMPLE_ENTITIES[0],
  },
};

export const MultipleSelection: Story = {
  args: {
    multiple: true,
    value: [SAMPLE_ENTITIES[0], SAMPLE_ENTITIES[2]],
    placeholder: 'Search and add customers...',
  },
};

export const CustomItemTemplate: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div class="max-w-md">
        <iv-autocomplete
          [suggestions]="suggestions"
          [filterMode]="filterMode"
          [optionLabel]="optionLabel"
          [placeholder]="placeholder"
        >
          <ng-template #item let-entity>
            <div class="flex items-center justify-between gap-3 w-full">
              <span class="font-medium">{{ entity.name }}</span>
              <span class="text-xs text-muted-foreground">{{ entity.category }}</span>
            </div>
          </ng-template>
          <ng-template #selectedItem let-entity let-label="label">
            <div class="flex items-center justify-between gap-2 w-full">
              <span class="font-medium truncate">{{ label }}</span>
              @if (entity?.category) {
                <span class="text-xs text-muted-foreground shrink-0">{{ entity.category }}</span>
              }
            </div>
          </ng-template>
        </iv-autocomplete>
      </div>
    `,
  }),
};

export const MultipleWithCustomItemView: Story = {
  render: (args) => ({
    props: {
      ...args,
      selectedValues: [SAMPLE_ENTITIES[0], SAMPLE_ENTITIES[1]],
    },
    template: `
      <div class="max-w-md">
        <iv-autocomplete
          [suggestions]="suggestions"
          [multiple]="true"
          [(value)]="selectedValues"
          filterMode="local"
          optionLabel="name"
          placeholder="Add customers..."
        >
          <ng-template #item let-entity let-selected="selected">
            <div class="flex items-center justify-between gap-3 w-full">
              <div class="flex flex-col min-w-0">
                <span class="font-medium truncate">{{ entity.name }}</span>
                <span class="text-xs text-muted-foreground">{{ entity.category }}</span>
              </div>
              @if (selected) {
                <span class="text-xs font-medium text-primary shrink-0">Selected</span>
              }
            </div>
          </ng-template>
          <ng-template #selectedItem let-entity let-label="label" let-remove="remove">
            <span class="inline-flex items-center gap-1.5 rounded-sm border border-border bg-surface-subtle px-2 py-0.5 text-xs">
              <span class="font-medium">{{ label }}</span>
              @if (entity?.category) {
                <span class="text-muted-foreground">({{ entity.category }})</span>
              }
              <button type="button" class="text-muted-foreground hover:text-foreground" (click)="remove()">&times;</button>
            </span>
          </ng-template>
        </iv-autocomplete>
      </div>
    `,
  }),
};

export const EmptyAndLoading: Story = {
  render: () => ({
    template: `
      <div class="flex flex-col gap-4 max-w-md">
        <iv-autocomplete [suggestions]="[]" [loading]="true" placeholder="Searching server..." />
        <iv-autocomplete [suggestions]="[]" emptyMessage="No matching suppliers found." placeholder="No results..." />
      </div>
    `,
  }),
};
