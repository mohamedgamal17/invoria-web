import type { Meta, StoryObj } from '@storybook/angular';
import { IV_LISTBOX_COMPONENTS, IvOptionGroupLabelComponent } from '../index';

const meta: Meta<IvOptionGroupLabelComponent> = {
  title: 'UI/Forms/Listbox/IvOptionGroupLabel',
  component: IvOptionGroupLabelComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvOptionGroupLabelComponent>;

export const Default: Story = {
  render: () => ({
    props: { selected: 'one' },
    moduleMetadata: { imports: [...IV_LISTBOX_COMPONENTS] },
    template: `
      <iv-listbox [(value)]="selected">
        <iv-option-group>
          <iv-option-group-label>Section Label</iv-option-group-label>
          <iv-option value="one">Option One</iv-option>
        </iv-option-group>
      </iv-listbox>
    `,
  }),
};
