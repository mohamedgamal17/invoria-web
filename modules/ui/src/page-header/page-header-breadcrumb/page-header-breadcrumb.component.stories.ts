import type { Meta, StoryObj } from '@storybook/angular';
import { IV_PAGE_HEADER_COMPONENTS, IvPageHeaderBreadcrumbComponent } from '../index';
const meta: Meta<IvPageHeaderBreadcrumbComponent> = { title: 'UI/Composites/PageHeader/IvPageHeaderBreadcrumb', component: IvPageHeaderBreadcrumbComponent, tags: ['autodocs'] };
export default meta;
export const Default: StoryObj<IvPageHeaderBreadcrumbComponent> = {
  render: () => ({ moduleMetadata: { imports: [...IV_PAGE_HEADER_COMPONENTS] }, template: `<iv-page-header><iv-page-header-breadcrumb>Home / Orders</iv-page-header-breadcrumb></iv-page-header>` }),
};
