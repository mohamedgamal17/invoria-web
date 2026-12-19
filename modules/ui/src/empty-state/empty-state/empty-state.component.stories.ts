import type { Meta, StoryObj } from '@storybook/angular';
import { Inbox, LucideAngularModule } from 'lucide-angular';
import { IvButtonComponent } from '../../button';
import { IV_EMPTY_STATE_COMPONENTS, IvEmptyStateComponent } from '../index';

const meta: Meta<IvEmptyStateComponent> = {
  title: 'UI/Composites/IvEmptyState',
  component: IvEmptyStateComponent,
  tags: ['autodocs'],
  args: { variant: 'bordered', size: 'md' },
};

export default meta;
type Story = StoryObj<IvEmptyStateComponent>;

export const Default: Story = {
  render: (args) => ({
    props: { ...args, inboxIcon: Inbox },
    moduleMetadata: { imports: [...IV_EMPTY_STATE_COMPONENTS, IvButtonComponent, LucideAngularModule] },
    template: `
      <iv-empty-state [variant]="variant" [size]="size">
        <iv-empty-media><lucide-icon [img]="inboxIcon" [size]="22" /></iv-empty-media>
        <iv-empty-title>No orders yet</iv-empty-title>
        <iv-empty-description>Create your first order to start tracking sales.</iv-empty-description>
        <iv-empty-actions><iv-button size="sm">Create Order</iv-button></iv-empty-actions>
      </iv-empty-state>
    `,
  }),
};
