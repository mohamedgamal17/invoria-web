import type { Meta, StoryObj } from '@storybook/angular';
import { IvButtonComponent } from '../../button';
import { IV_PAGE_HEADER_COMPONENTS, IvPageHeaderComponent } from '../index';

const meta: Meta<IvPageHeaderComponent> = {
  title: 'UI/Composites/IvPageHeader',
  component: IvPageHeaderComponent,
  tags: ['autodocs'],
  args: { variant: 'card' },
};
export default meta;
export const Default: StoryObj<IvPageHeaderComponent> = {
  render: (args) => ({
    props: args,
    moduleMetadata: { imports: [...IV_PAGE_HEADER_COMPONENTS, IvButtonComponent] },
    template: `
      <iv-page-header [variant]="variant">
        <iv-page-header-eyebrow>Operations</iv-page-header-eyebrow>
        <iv-page-header-title>Sales Orders</iv-page-header-title>
        <iv-page-header-description>Track, fulfill, and invoice customer orders.</iv-page-header-description>
        <iv-page-header-actions>
          <iv-button size="sm" appearance="outline">Export</iv-button>
          <iv-button size="sm">New Order</iv-button>
        </iv-page-header-actions>
      </iv-page-header>
    `,
  }),
};
