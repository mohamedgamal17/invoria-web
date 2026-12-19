import type { Meta, StoryObj } from '@storybook/angular';
import { IvButtonComponent } from '../button';
import { IvButtonLabelComponent } from './button-label.component';

const meta: Meta<IvButtonLabelComponent> = {
  title: 'UI/Button/Label',
  component: IvButtonLabelComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvButtonLabelComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvButtonComponent, IvButtonLabelComponent] },
    template: `
      <iv-button>
        <iv-button-label>Save Changes</iv-button-label>
      </iv-button>
    `,
  }),
};
