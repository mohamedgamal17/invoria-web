import type { Meta, StoryObj } from '@storybook/angular';
import { IV_BREADCRUMB_COMPONENTS, IvBreadcrumbSeparatorComponent } from '../index';

const meta: Meta<IvBreadcrumbSeparatorComponent> = {
  title: 'UI/Breadcrumb/IvBreadcrumbSeparator',
  component: IvBreadcrumbSeparatorComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvBreadcrumbSeparatorComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_BREADCRUMB_COMPONENTS] },
    template: `<iv-breadcrumb-separator>&gt;</iv-breadcrumb-separator>`,
  }),
};
