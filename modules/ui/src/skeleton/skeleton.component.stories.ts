import type { Meta, StoryObj } from '@storybook/angular';
import { IvSkeletonComponent } from './skeleton.component';

const meta: Meta<IvSkeletonComponent> = {
  title: 'UI/Primitives/IvSkeleton',
  component: IvSkeletonComponent,
  tags: ['autodocs'],
  args: {
    variant: 'rect',
    width: '100%',
    height: '1.25rem',
    lines: 1,
    animated: true,
  },
};

export default meta;
type Story = StoryObj<IvSkeletonComponent>;

export const Default: Story = {};

export const TextLines: Story = {
  args: {
    variant: 'text',
    lines: 3,
  },
};

export const ComposedCardSkeleton: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvSkeletonComponent] },
    template: `
      <div style="display: flex; align-items: center; gap: 0.75rem; max-width: 22rem;">
        <iv-skeleton variant="circle" width="2.5rem" />
        <div style="flex: 1;">
          <iv-skeleton variant="text" [lines]="2" />
        </div>
      </div>
    `,
  }),
};
