import type { Meta, StoryObj } from '@storybook/angular';
import { IvButtonComponent } from '../../button';
import { IV_CARD_COMPONENTS, IvCardHeaderComponent } from '../index';

const meta: Meta<IvCardHeaderComponent> = {
  title: 'UI/Primitives/Card/IvCardHeader',
  component: IvCardHeaderComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvCardHeaderComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [...IV_CARD_COMPONENTS, IvButtonComponent] },
    template: `
      <iv-card style="max-width: 28rem;">
        <iv-card-header>
          <iv-card-title>Invoice Summary</iv-card-title>
          <iv-card-description>Updated today at 14:30</iv-card-description>
          <iv-card-actions><iv-button size="sm" appearance="outline">Export</iv-button></iv-card-actions>
        </iv-card-header>
      </iv-card>
    `,
  }),
};
