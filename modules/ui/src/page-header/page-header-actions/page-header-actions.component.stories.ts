import type { Meta, StoryObj } from '@storybook/angular';
import { IvButtonComponent } from '../../button';
import { IV_PAGE_HEADER_COMPONENTS, IvPageHeaderActionsComponent } from '../index';
const meta: Meta<IvPageHeaderActionsComponent> = { title: 'UI/Composites/PageHeader/IvPageHeaderActions', component: IvPageHeaderActionsComponent, tags: ['autodocs'] };
export default meta;
export const Default: StoryObj<IvPageHeaderActionsComponent> = {
  render: () => ({ moduleMetadata: { imports: [...IV_PAGE_HEADER_COMPONENTS, IvButtonComponent] }, template: `<iv-page-header><iv-page-header-actions><iv-button size="sm">Create</iv-button></iv-page-header-actions></iv-page-header>` }),
};
