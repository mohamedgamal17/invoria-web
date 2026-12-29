import type { Meta, StoryObj } from '@storybook/angular';
import { AuditCardComponent } from './audit-card.component';

const meta: Meta<AuditCardComponent> = {
  title: 'Management UI/Shared/Audit Card',
  component: AuditCardComponent,
  tags: ['autodocs'],
  args: {
    eyebrow: 'Audit',
    title: 'Lifecycle Information',
    createdAt: '2026-05-10T09:00:00Z',
    lastModifiedAt: '2026-10-12T15:30:00Z',
  },
};

export default meta;
type Story = StoryObj<AuditCardComponent>;

export const Default: Story = {};

export const CreatedOnly: Story = {
  args: {
    lastModifiedAt: null,
  },
};

export const EmptyState: Story = {
  args: {
    createdAt: null,
    lastModifiedAt: null,
  },
};
