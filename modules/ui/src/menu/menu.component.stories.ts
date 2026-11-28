import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { Copy, Download, Eye, Pencil, Settings, Trash2 } from 'lucide-angular';
import { IvButtonComponent } from '../button';
import { IvListItemComponent } from '../list';
import { IvMenuComponent, type IvMenuItem } from './index';

const DEFAULT_MENU_ITEMS: IvMenuItem[] = [
  { id: 'view', label: 'View details', icon: Eye },
  { id: 'edit', label: 'Edit item', icon: Pencil },
  { id: 'duplicate', label: 'Duplicate', icon: Copy },
  { id: 'export', label: 'Export', icon: Download },
];

const RICH_MENU_ITEMS: IvMenuItem[] = [
  { id: 'view', label: 'View details', icon: Eye, active: true },
  { id: 'edit', label: 'Edit item', icon: Pencil, badge: 'Beta' },
  { id: 'settings', label: 'Preferences', icon: Settings },
  { id: 'sep-1', label: '', separator: true },
  { id: 'delete', label: 'Delete', icon: Trash2, disabled: true },
];

const GROUPED_MENU_ITEMS: IvMenuItem[] = [
  {
    id: 'group-actions',
    label: 'Actions',
    items: [
      { id: 'view', label: 'View details', icon: Eye, active: true },
      { id: 'edit', label: 'Edit item', icon: Pencil, badge: 'New' },
      { id: 'duplicate', label: 'Duplicate', icon: Copy },
    ],
  },
  { id: 'sep-groups', label: '', separator: true },
  {
    id: 'group-manage',
    label: 'Manage',
    items: [
      { id: 'export', label: 'Export', icon: Download },
      { id: 'settings', label: 'Preferences', icon: Settings },
      { id: 'delete', label: 'Delete', icon: Trash2, disabled: true },
    ],
  },
];

const meta: Meta<IvMenuComponent> = {
  title: 'UI/IvMenu',
  component: IvMenuComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [IvButtonComponent, IvListItemComponent],
    }),
  ],
  argTypes: {
    placement: {
      control: { type: 'select' },
      options: [
        'top',
        'top-start',
        'top-end',
        'bottom',
        'bottom-start',
        'bottom-end',
        'left',
        'left-start',
        'left-end',
        'right',
        'right-start',
        'right-end',
      ],
    },
    offset: { control: 'number' },
    variant: {
      control: { type: 'select' },
      options: ['default', 'pill', 'underline'],
    },
    divide: { control: 'boolean' },
    closeOnSelect: { control: 'boolean' },
    closeOnOutsideClick: { control: 'boolean' },
    closeOnEscape: { control: 'boolean' },
    matchAnchorWidth: { control: 'boolean' },
    opened: { action: 'opened' },
    closed: { action: 'closed' },
    itemSelect: { action: 'itemSelect' },
  },
  args: {
    items: DEFAULT_MENU_ITEMS,
    placement: 'bottom-start',
    offset: 6,
    variant: 'default',
    divide: false,
    closeOnSelect: true,
    closeOnOutsideClick: true,
    closeOnEscape: true,
    matchAnchorWidth: false,
    ariaLabel: 'Actions menu',
  },
};

export default meta;
type Story = StoryObj<IvMenuComponent>;

export const Default: Story = {
  render: (storyArgs) => ({
    props: {
      ...storyArgs,
    },
    template: `
      <div class="inline-block">
        <button
          #triggerBtn
          type="button"
          class="px-4 py-2 rounded-md border border-border bg-surface text-foreground text-sm font-medium"
          (click)="menuRef.toggle(triggerBtn)"
        >
          Open Menu
        </button>

        <iv-menu
          #menuRef
          [items]="items"
          [placement]="placement"
          [offset]="offset"
          [variant]="variant"
          [divide]="divide"
          [closeOnSelect]="closeOnSelect"
          [closeOnOutsideClick]="closeOnOutsideClick"
          [closeOnEscape]="closeOnEscape"
          [matchAnchorWidth]="matchAnchorWidth"
          [ariaLabel]="ariaLabel"
          (opened)="opened($event)"
          (closed)="closed($event)"
          (itemSelect)="itemSelect($event)"
        />
      </div>
    `,
  }),
};

export const WithSeparatorsAndDisabled: Story = {
  args: {
    items: RICH_MENU_ITEMS,
  },
  render: (storyArgs) => ({
    props: {
      ...storyArgs,
    },
    template: `
      <div class="inline-block">
        <button
          #triggerBtn
          type="button"
          class="px-4 py-2 rounded-md border border-border bg-surface text-foreground text-sm font-medium"
          (click)="menuRef.toggle(triggerBtn)"
        >
          Actions
        </button>

        <iv-menu
          #menuRef
          [items]="items"
          [placement]="placement"
          [offset]="offset"
          [variant]="variant"
          [closeOnSelect]="closeOnSelect"
          (itemSelect)="itemSelect($event)"
        />
      </div>
    `,
  }),
};

export const CustomItemTemplate: Story = {
  args: {
    items: DEFAULT_MENU_ITEMS,
  },
  render: (storyArgs) => ({
    props: {
      ...storyArgs,
    },
    template: `
      <div class="inline-block">
        <button
          #triggerBtn
          type="button"
          class="px-4 py-2 rounded-md border border-border bg-surface text-foreground text-sm font-medium"
          (click)="menuRef.toggle(triggerBtn)"
        >
          Custom Template Menu
        </button>

        <iv-menu #menuRef [items]="items" [placement]="placement" [offset]="offset">
          <ng-template #menuItem let-item let-index="index">
            <button
              type="button"
              class="w-full flex items-center justify-between px-3 py-2 text-sm text-foreground rounded-md hover:bg-muted text-start"
              (click)="menuRef.hide()"
            >
              <span>{{ item.label }}</span>
              <span class="text-xs text-muted-foreground">#{{ index + 1 }}</span>
            </button>
          </ng-template>
        </iv-menu>
      </div>
    `,
  }),
};

export const ProjectedContent: Story = {
  args: {
    items: [],
  },
  render: (storyArgs) => ({
    props: {
      ...storyArgs,
    },
    template: `
      <div class="inline-block">
        <button
          #triggerBtn
          type="button"
          class="px-4 py-2 rounded-md border border-border bg-surface text-foreground text-sm font-medium"
          (click)="menuRef.toggle(triggerBtn)"
        >
          Projected Items Menu
        </button>

        <iv-menu #menuRef [placement]="placement" [offset]="offset">
          <iv-list-item label="Profile" (itemClick)="menuRef.hide()" />
          <iv-list-item label="Billing" badge="Pro" (itemClick)="menuRef.hide()" />
          <iv-list-item label="Sign out" (itemClick)="menuRef.hide()" />
        </iv-menu>
      </div>
    `,
  }),
};

export const WithGroups: Story = {
  args: {
    items: GROUPED_MENU_ITEMS,
  },
  render: (storyArgs) => ({
    props: {
      ...storyArgs,
    },
    template: `
      <div class="inline-block">
        <button
          #triggerBtn
          type="button"
          class="px-4 py-2 rounded-md border border-border bg-surface text-foreground text-sm font-medium"
          (click)="menuRef.toggle(triggerBtn)"
        >
          Grouped Menu
        </button>

        <iv-menu
          #menuRef
          [items]="items"
          [placement]="placement"
          [offset]="offset"
          [variant]="variant"
          [closeOnSelect]="closeOnSelect"
          (itemSelect)="itemSelect($event)"
        />
      </div>
    `,
  }),
};

export const CustomGroupTemplate: Story = {
  args: {
    items: GROUPED_MENU_ITEMS,
  },
  render: (storyArgs) => ({
    props: {
      ...storyArgs,
    },
    template: `
      <div class="inline-block">
        <button
          #triggerBtn
          type="button"
          class="px-4 py-2 rounded-md border border-border bg-surface text-foreground text-sm font-medium"
          (click)="menuRef.toggle(triggerBtn)"
        >
          Custom Group Header
        </button>

        <iv-menu
          #menuRef
          [items]="items"
          [placement]="placement"
          [offset]="offset"
          (itemSelect)="itemSelect($event)"
        >
          <ng-template #menuGroup let-groupItem let-groupIndex="index">
            <div class="px-3 py-1.5 text-xs font-semibold text-primary">
              {{ groupIndex + 1 }}. {{ groupItem.label }}
            </div>
          </ng-template>
        </iv-menu>
      </div>
    `,
  }),
};
