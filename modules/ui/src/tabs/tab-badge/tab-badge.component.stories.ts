import type { Meta, StoryObj } from '@storybook/angular';
import { IvTabComponent } from '../tab';
import { IvTabBadgeComponent } from './tab-badge.component';

const meta: Meta<IvTabBadgeComponent> = {
  title: 'UI/Tabs/TabBadge',
  component: IvTabBadgeComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvTabBadgeComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvTabComponent, IvTabBadgeComponent] },
    template: `<iv-tab value="overview">Overview<iv-tab-badge>5</iv-tab-badge></iv-tab>`,
  }),
};
