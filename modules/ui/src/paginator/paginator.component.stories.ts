import type { Meta, StoryObj } from '@storybook/angular';
import { IvPaginatorComponent } from './paginator.component';

const meta: Meta<IvPaginatorComponent> = {
  title: 'UI/Paginator',
  component: IvPaginatorComponent,
  tags: ['autodocs'],
  argTypes: {
    first: { control: 'number' },
    rows: { control: 'number' },
    totalRecords: { control: 'number' },
    maxVisiblePages: { control: 'number' },
    showRowsPerPage: { control: 'boolean' },
    showSummary: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: {
    first: 25,
    rows: 25,
    totalRecords: 240,
    rowsPerPageOptions: [25, 50, 100, 200],
    maxVisiblePages: 5,
    showRowsPerPage: true,
    showSummary: true,
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<IvPaginatorComponent>;

export const Default: Story = {};

export const Empty: Story = {
  args: {
    first: 0,
    rows: 25,
    totalRecords: 0,
  },
};

export const LargePageSizeOptions: Story = {
  args: {
    first: 0,
    rows: 100,
    totalRecords: 5420,
    rowsPerPageOptions: [10, 25, 50, 100, 500, 1000],
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};
