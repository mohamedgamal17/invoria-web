import type { Meta, StoryObj } from '@storybook/angular';
import { IV_TOOLBAR_COMPONENTS, IvToolbarStartComponent } from '../index';
const meta: Meta<IvToolbarStartComponent> = { title: 'UI/Composites/Toolbar/IvToolbarStart', component: IvToolbarStartComponent, tags: ['autodocs'] };
export default meta;
export const Default: StoryObj<IvToolbarStartComponent> = {
  render: () => ({ moduleMetadata: { imports: [...IV_TOOLBAR_COMPONENTS] }, template: `<iv-toolbar><iv-toolbar-start>Start</iv-toolbar-start></iv-toolbar>` }),
};
