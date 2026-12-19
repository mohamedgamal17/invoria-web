import { provideRouter } from '@angular/router';
import { applicationConfig, type Meta, type StoryObj } from '@storybook/angular';
import { IV_BREADCRUMB_COMPONENTS, IvBreadcrumbItemComponent } from '../index';

const meta: Meta<IvBreadcrumbItemComponent> = {
  title: 'UI/Breadcrumb/IvBreadcrumbItem',
  component: IvBreadcrumbItemComponent,
  tags: ['autodocs'],
  decorators: [applicationConfig({ providers: [provideRouter([])] })],
};

export default meta;
type Story = StoryObj<IvBreadcrumbItemComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_BREADCRUMB_COMPONENTS] },
    template: `
      <iv-breadcrumb>
        <iv-breadcrumb-item routerLink="/">Home</iv-breadcrumb-item>
        <iv-breadcrumb-item>Current Page</iv-breadcrumb-item>
      </iv-breadcrumb>
    `,
  }),
};
