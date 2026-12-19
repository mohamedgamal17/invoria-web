import type { Meta, StoryObj } from '@storybook/angular';
import { IvTabComponent } from '../tab';
import { IvTabIconComponent } from './tab-icon.component';

const meta: Meta<IvTabIconComponent> = {
  title: 'UI/Tabs/TabIcon',
  component: IvTabIconComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvTabIconComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvTabComponent, IvTabIconComponent] },
    template: `<iv-tab value="overview"><iv-tab-icon>•</iv-tab-icon>Overview</iv-tab>`,
  }),
};
