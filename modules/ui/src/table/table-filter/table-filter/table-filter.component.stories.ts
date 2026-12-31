import type { Meta, StoryObj } from '@storybook/angular';
import { IV_BUTTON_COMPONENTS } from '../../../button';
import { IV_INPUT_COMPONENTS, IV_LABEL_COMPONENTS } from '../../../forms';
import { IV_TABLE_COMPONENTS } from '../../index';
import { IV_TABLE_FILTER_COMPONENTS, IvTableFilterComponent } from '../index';

const meta: Meta<IvTableFilterComponent> = {
  title: 'UI/Composites/Table/IvTableFilter',
  component: IvTableFilterComponent,
  tags: ['autodocs'],
};

export default meta;

export const Default: StoryObj<IvTableFilterComponent> = {
  render: () => ({
    moduleMetadata: {
      imports: [...IV_TABLE_FILTER_COMPONENTS, ...IV_BUTTON_COMPONENTS, ...IV_INPUT_COMPONENTS, ...IV_LABEL_COMPONENTS],
    },
    template: `
      <iv-table-filter variant="surface" [collapsible]="true">
        <iv-table-filter-header>
          <span class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Filters</span>
        </iv-table-filter-header>
        <iv-table-filter-fields>
          <div class="flex flex-col gap-1.5">
            <iv-label htmlFor="story-filter-search" size="sm">
              <iv-label-text>Product name</iv-label-text>
            </iv-label>
            <iv-text-input domId="story-filter-search" placeholder="Search products..." [clearable]="true" />
          </div>
        </iv-table-filter-fields>
        <iv-table-filter-actions>
          <iv-button size="sm" variant="secondary" appearance="ghost">
            <iv-button-label>Clear filters</iv-button-label>
          </iv-button>
        </iv-table-filter-actions>
      </iv-table-filter>
    `,
  }),
};

export const WithActiveFilters: StoryObj<IvTableFilterComponent> = {
  render: () => ({
    moduleMetadata: {
      imports: [...IV_TABLE_FILTER_COMPONENTS, ...IV_BUTTON_COMPONENTS, ...IV_INPUT_COMPONENTS, ...IV_LABEL_COMPONENTS],
    },
    template: `
      <iv-table-filter variant="surface" [activeCount]="2" [collapsible]="true">
        <iv-table-filter-header>
          <span class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Filters</span>
        </iv-table-filter-header>
        <iv-table-filter-fields>
          <div class="flex flex-col gap-1.5">
            <iv-label htmlFor="story-filter-name" size="sm">
              <iv-label-text>Name</iv-label-text>
            </iv-label>
            <iv-text-input domId="story-filter-name" value="Widget" [clearable]="true" />
          </div>
          <div class="flex flex-col gap-1.5">
            <iv-label htmlFor="story-filter-sku" size="sm">
              <iv-label-text>SKU</iv-label-text>
            </iv-label>
            <iv-text-input domId="story-filter-sku" value="WDG-01" [clearable]="true" />
          </div>
        </iv-table-filter-fields>
        <iv-table-filter-actions>
          <iv-button size="sm" variant="secondary" appearance="ghost">
            <iv-button-label>Clear filters</iv-button-label>
          </iv-button>
        </iv-table-filter-actions>
      </iv-table-filter>
    `,
  }),
};

export const EmbeddedInTable: StoryObj<IvTableFilterComponent> = {
  render: () => ({
    moduleMetadata: {
      imports: [
        ...IV_TABLE_COMPONENTS,
        ...IV_TABLE_FILTER_COMPONENTS,
        ...IV_BUTTON_COMPONENTS,
        ...IV_INPUT_COMPONENTS,
        ...IV_LABEL_COMPONENTS,
      ],
    },
    template: `
      <iv-table [bordered]="true" [hoverable]="true">
        <iv-table-filter variant="embedded" [activeCount]="1" [collapsible]="true">
          <iv-table-filter-header>
            <span class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Filters</span>
          </iv-table-filter-header>
          <iv-table-filter-fields>
            <div class="flex flex-col gap-1.5">
              <iv-label htmlFor="story-embedded-search" size="sm">
                <iv-label-text>Search</iv-label-text>
              </iv-label>
              <iv-text-input domId="story-embedded-search" value="Acme" [clearable]="true" />
            </div>
          </iv-table-filter-fields>
          <iv-table-filter-actions>
            <iv-button size="sm" variant="secondary" appearance="ghost">
              <iv-button-label>Clear</iv-button-label>
            </iv-button>
          </iv-table-filter-actions>
        </iv-table-filter>
        <iv-table-header>
          <iv-table-row>
            <iv-table-head>Customer</iv-table-head>
            <iv-table-head align="right">Total</iv-table-head>
          </iv-table-row>
        </iv-table-header>
        <iv-table-body>
          <iv-table-row>
            <iv-table-cell>Acme Corp</iv-table-cell>
            <iv-table-cell align="right">120.00</iv-table-cell>
          </iv-table-row>
        </iv-table-body>
      </iv-table>
    `,
  }),
};

export const CollapsibleMobile: StoryObj<IvTableFilterComponent> = {
  render: () => ({
    moduleMetadata: {
      imports: [...IV_TABLE_FILTER_COMPONENTS, ...IV_BUTTON_COMPONENTS, ...IV_INPUT_COMPONENTS, ...IV_LABEL_COMPONENTS],
    },
    template: `
      <div style="max-width: 390px;">
        <iv-table-filter variant="surface" [activeCount]="1" [collapsible]="true" [expanded]="false">
          <iv-table-filter-header>
            <span class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Filters</span>
          </iv-table-filter-header>
          <iv-table-filter-fields>
            <div class="flex flex-col gap-1.5">
              <iv-label htmlFor="story-mobile-search" size="sm">
                <iv-label-text>Search</iv-label-text>
              </iv-label>
              <iv-text-input domId="story-mobile-search" value="Widget" [clearable]="true" />
            </div>
          </iv-table-filter-fields>
          <iv-table-filter-actions>
            <iv-button size="sm" variant="secondary" appearance="ghost">
              <iv-button-label>Clear</iv-button-label>
            </iv-button>
          </iv-table-filter-actions>
        </iv-table-filter>
      </div>
    `,
  }),
};

export const LoadingState: StoryObj<IvTableFilterComponent> = {
  render: () => ({
    moduleMetadata: {
      imports: [...IV_TABLE_FILTER_COMPONENTS, ...IV_BUTTON_COMPONENTS, ...IV_INPUT_COMPONENTS, ...IV_LABEL_COMPONENTS],
    },
    template: `
      <iv-table-filter variant="surface" [loading]="true">
        <iv-table-filter-header>
          <span class="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Filters</span>
        </iv-table-filter-header>
        <iv-table-filter-fields>
          <div class="flex flex-col gap-1.5">
            <iv-label htmlFor="story-loading-search" size="sm" [disabled]="true">
              <iv-label-text>Search</iv-label-text>
            </iv-label>
            <iv-text-input domId="story-loading-search" [disabled]="true" placeholder="Loading..." />
          </div>
        </iv-table-filter-fields>
        <iv-table-filter-actions>
          <iv-button size="sm" variant="secondary" appearance="ghost" [disabled]="true">
            <iv-button-label>Clear</iv-button-label>
          </iv-button>
        </iv-table-filter-actions>
      </iv-table-filter>
    `,
  }),
};
