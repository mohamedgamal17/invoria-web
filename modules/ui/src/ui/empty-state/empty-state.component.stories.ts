import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { Plus, Search } from 'lucide-angular';
import { IvButtonComponent } from '../../button';
import { EmptyStateComponent } from './empty-state.component';

const meta: Meta<EmptyStateComponent> = {
  title: 'UI/EmptyState',
  component: EmptyStateComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [IvButtonComponent],
    }),
  ],
};

export default meta;
type Story = StoryObj<EmptyStateComponent>;

export const Default: Story = {
  args: {
    title: 'No products found',
    description: 'Try adjusting your search or filter to find what you are looking for.',
  },
};

export const CustomIconWithAction: Story = {
  args: {
    icon: Search,
    title: 'No matching results',
    description: 'Your search did not match any records. Clear filters or add a new entry.',
  },
  render: (args) => ({
    props: {
      ...args,
      plusIcon: Plus,
    },
    template: `
      <app-empty-state [icon]="icon" [title]="title" [description]="description">
        <iv-button variant="secondary" appearance="outline" size="sm" text="Clear filters" />
        <iv-button variant="primary" appearance="solid" size="sm" [icon]="plusIcon" text="Create item" />
      </app-empty-state>
    `,
  }),
};
