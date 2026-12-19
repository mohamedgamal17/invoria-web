import type { Meta, StoryObj } from '@storybook/angular';
import { IV_EMPTY_STATE_COMPONENTS, IvEmptyDescriptionComponent } from '../index';

const meta: Meta<IvEmptyDescriptionComponent> = {
  title: 'UI/Composites/EmptyState/IvEmptyDescription',
  component: IvEmptyDescriptionComponent,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<IvEmptyDescriptionComponent> = {
  render: () => ({
    moduleMetadata: { imports: [...IV_EMPTY_STATE_COMPONENTS] },
    template: `<iv-empty-state><iv-empty-description>Try adjusting your search filters.</iv-empty-description></iv-empty-state>`,
  }),
};
