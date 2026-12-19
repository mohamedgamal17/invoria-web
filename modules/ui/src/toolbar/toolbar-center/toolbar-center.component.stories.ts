import type { Meta, StoryObj } from '@storybook/angular';
import { IV_TOOLBAR_COMPONENTS, IvToolbarCenterComponent } from '../index';
const meta: Meta<IvToolbarCenterComponent> = { title: 'UI/Composites/Toolbar/IvToolbarCenter', component: IvToolbarCenterComponent, tags: ['autodocs'] };
export default meta;
export const Default: StoryObj<IvToolbarCenterComponent> = {
  render: () => ({ moduleMetadata: { imports: [...IV_TOOLBAR_COMPONENTS] }, template: `<iv-toolbar><iv-toolbar-center>Center</iv-toolbar-center></iv-toolbar>` }),
};
