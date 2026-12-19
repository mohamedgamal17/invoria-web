import type { Meta, StoryObj } from '@storybook/angular';
import { IvButtonComponent } from '../../button';
import { IV_TOOLBAR_COMPONENTS, IvToolbarComponent } from '../index';

const meta: Meta<IvToolbarComponent> = {
  title: 'UI/Composites/IvToolbar',
  component: IvToolbarComponent,
  tags: ['autodocs'],
  args: { variant: 'card' },
};
export default meta;
export const Default: StoryObj<IvToolbarComponent> = {
  render: (args) => ({
    props: args,
    moduleMetadata: { imports: [...IV_TOOLBAR_COMPONENTS, IvButtonComponent] },
    template: `
      <iv-toolbar [variant]="variant">
        <iv-toolbar-start><iv-button size="sm" appearance="outline">Back</iv-button></iv-toolbar-start>
        <iv-toolbar-center>Order #1042</iv-toolbar-center>
        <iv-toolbar-end><iv-button size="sm">Edit</iv-button></iv-toolbar-end>
      </iv-toolbar>
    `,
  }),
};
