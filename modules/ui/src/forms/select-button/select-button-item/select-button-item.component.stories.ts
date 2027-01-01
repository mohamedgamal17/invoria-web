import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { IvSelectButtonComponent } from '../select-button';
import { IvSelectButtonItemComponent } from './select-button-item.component';

const meta: Meta<IvSelectButtonItemComponent> = {
  title: 'UI/Forms/IvSelectButtonItem',
  component: IvSelectButtonItemComponent,
  tags: ['autodocs'],
  decorators: [moduleMetadata({ imports: [IvSelectButtonComponent] })],
};

export default meta;
type Story = StoryObj<IvSelectButtonItemComponent>;

export const Default: Story = {
  render: () => ({
    template: `
      <iv-select-button value="one" ariaLabel="Item preview">
        <iv-select-button-item value="one">Selected</iv-select-button-item>
        <iv-select-button-item value="two">Default</iv-select-button-item>
      </iv-select-button>
    `,
  }),
};
