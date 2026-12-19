import type { Meta, StoryObj } from '@storybook/angular';
import { IvButtonComponent } from '../../button';
import { IV_EMPTY_STATE_COMPONENTS, IvEmptyActionsComponent } from '../index';

const meta: Meta<IvEmptyActionsComponent> = {
  title: 'UI/Composites/EmptyState/IvEmptyActions',
  component: IvEmptyActionsComponent,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<IvEmptyActionsComponent> = {
  render: () => ({
    moduleMetadata: { imports: [...IV_EMPTY_STATE_COMPONENTS, IvButtonComponent] },
    template: `<iv-empty-state><iv-empty-actions><iv-button size="sm">Retry</iv-button></iv-empty-actions></iv-empty-state>`,
  }),
};
