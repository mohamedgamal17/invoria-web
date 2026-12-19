import type { Meta, StoryObj } from '@storybook/angular';
import { IvNavigationGroupComponent } from '../navigation-group';
import { IvNavigationGroupLabelComponent } from './navigation-group-label.component';

const meta: Meta<IvNavigationGroupLabelComponent> = {
  title: 'UI/NavigationMenu/GroupLabel',
  component: IvNavigationGroupLabelComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvNavigationGroupLabelComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvNavigationGroupComponent, IvNavigationGroupLabelComponent] },
    template: `<iv-navigation-group><iv-navigation-group-label>Workspace</iv-navigation-group-label></iv-navigation-group>`,
  }),
};
