import type { Meta, StoryObj } from '@storybook/angular';
import { IV_EMPTY_STATE_COMPONENTS, IvEmptyTitleComponent } from '../index';

const meta: Meta<IvEmptyTitleComponent> = {
  title: 'UI/Composites/EmptyState/IvEmptyTitle',
  component: IvEmptyTitleComponent,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<IvEmptyTitleComponent> = {
  render: () => ({
    moduleMetadata: { imports: [...IV_EMPTY_STATE_COMPONENTS] },
    template: `<iv-empty-state><iv-empty-title>No results</iv-empty-title></iv-empty-state>`,
  }),
};
