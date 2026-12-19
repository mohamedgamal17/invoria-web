import type { Meta, StoryObj } from '@storybook/angular';
import { IV_PAGE_HEADER_COMPONENTS, IvPageHeaderDescriptionComponent } from '../index';
const meta: Meta<IvPageHeaderDescriptionComponent> = { title: 'UI/Composites/PageHeader/IvPageHeaderDescription', component: IvPageHeaderDescriptionComponent, tags: ['autodocs'] };
export default meta;
export const Default: StoryObj<IvPageHeaderDescriptionComponent> = {
  render: () => ({ moduleMetadata: { imports: [...IV_PAGE_HEADER_COMPONENTS] }, template: `<iv-page-header><iv-page-header-description>Manage accounts.</iv-page-header-description></iv-page-header>` }),
};
