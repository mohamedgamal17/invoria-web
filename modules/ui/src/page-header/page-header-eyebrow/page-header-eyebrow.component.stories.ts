import type { Meta, StoryObj } from '@storybook/angular';
import { IV_PAGE_HEADER_COMPONENTS, IvPageHeaderEyebrowComponent } from '../index';
const meta: Meta<IvPageHeaderEyebrowComponent> = { title: 'UI/Composites/PageHeader/IvPageHeaderEyebrow', component: IvPageHeaderEyebrowComponent, tags: ['autodocs'] };
export default meta;
export const Default: StoryObj<IvPageHeaderEyebrowComponent> = {
  render: () => ({ moduleMetadata: { imports: [...IV_PAGE_HEADER_COMPONENTS] }, template: `<iv-page-header><iv-page-header-eyebrow>Operations</iv-page-header-eyebrow></iv-page-header>` }),
};
