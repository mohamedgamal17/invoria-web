import type { Meta, StoryObj } from '@storybook/angular';
import { IvTabComponent } from '../tab';
import { IvTabLabelComponent } from './tab-label.component';

const meta: Meta<IvTabLabelComponent> = {
  title: 'UI/Tabs/TabLabel',
  component: IvTabLabelComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvTabLabelComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvTabComponent, IvTabLabelComponent] },
    template: `<iv-tab value="overview"><iv-tab-label>Overview</iv-tab-label></iv-tab>`,
  }),
};
