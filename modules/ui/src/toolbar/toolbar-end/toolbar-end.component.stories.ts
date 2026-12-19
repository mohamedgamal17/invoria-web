import type { Meta, StoryObj } from '@storybook/angular';
import { IV_TOOLBAR_COMPONENTS, IvToolbarEndComponent } from '../index';
const meta: Meta<IvToolbarEndComponent> = { title: 'UI/Composites/Toolbar/IvToolbarEnd', component: IvToolbarEndComponent, tags: ['autodocs'] };
export default meta;
export const Default: StoryObj<IvToolbarEndComponent> = {
  render: () => ({ moduleMetadata: { imports: [...IV_TOOLBAR_COMPONENTS] }, template: `<iv-toolbar><iv-toolbar-end>End</iv-toolbar-end></iv-toolbar>` }),
};
