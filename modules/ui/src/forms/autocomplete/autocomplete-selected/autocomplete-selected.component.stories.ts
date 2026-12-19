import type { Meta, StoryObj } from '@storybook/angular';
import { IvAutocompleteComponent } from '../autocomplete';
import { IvAutocompleteSelectedComponent } from './autocomplete-selected.component';

const meta: Meta<IvAutocompleteSelectedComponent> = {
  title: 'UI/Autocomplete/Selected',
  component: IvAutocompleteSelectedComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvAutocompleteSelectedComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvAutocompleteComponent, IvAutocompleteSelectedComponent] },
    template: `<iv-autocomplete><iv-autocomplete-selected>Selected item</iv-autocomplete-selected></iv-autocomplete>`,
  }),
};
