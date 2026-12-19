import type { Meta, StoryObj } from '@storybook/angular';
import { IV_LISTBOX_COMPONENTS, IvOptionGroupComponent } from '../index';

const meta: Meta<IvOptionGroupComponent> = {
  title: 'UI/Forms/Listbox/IvOptionGroup',
  component: IvOptionGroupComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvOptionGroupComponent>;

export const Default: Story = {
  render: () => ({
    props: { selected: 'one' },
    moduleMetadata: { imports: [...IV_LISTBOX_COMPONENTS] },
    template: `
      <iv-listbox [(value)]="selected">
        <iv-option-group>
          <iv-option-group-label>Group A</iv-option-group-label>
          <iv-option value="one">Option One</iv-option>
        </iv-option-group>
      </iv-listbox>
    `,
  }),
};
