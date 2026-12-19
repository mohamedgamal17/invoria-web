import type { Meta, StoryObj } from '@storybook/angular';
import { IV_PAGE_HEADER_COMPONENTS, IvPageHeaderTitleComponent } from '../index';
const meta: Meta<IvPageHeaderTitleComponent> = { title: 'UI/Composites/PageHeader/IvPageHeaderTitle', component: IvPageHeaderTitleComponent, tags: ['autodocs'] };
export default meta;
export const Default: StoryObj<IvPageHeaderTitleComponent> = {
  render: () => ({ moduleMetadata: { imports: [...IV_PAGE_HEADER_COMPONENTS] }, template: `<iv-page-header><iv-page-header-title>Customers</iv-page-header-title></iv-page-header>` }),
};
