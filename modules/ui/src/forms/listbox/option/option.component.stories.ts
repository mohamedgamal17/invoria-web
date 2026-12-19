import type { Meta, StoryObj } from '@storybook/angular';
import { IV_LISTBOX_COMPONENTS, IvOptionComponent } from '../index';

const meta: Meta<IvOptionComponent> = {
  title: 'UI/Forms/Listbox/IvOption',
  component: IvOptionComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvOptionComponent>;

export const Default: Story = {
  render: () => ({
    props: { selected: 'one' },
    moduleMetadata: { imports: [...IV_LISTBOX_COMPONENTS] },
    template: `
      <iv-listbox [(value)]="selected">
        <iv-option value="one">Option One</iv-option>
        <iv-option value="two">Option Two</iv-option>
      </iv-listbox>
    `,
  }),
};
