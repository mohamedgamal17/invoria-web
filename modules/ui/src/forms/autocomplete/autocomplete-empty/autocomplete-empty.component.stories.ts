import type { Meta, StoryObj } from '@storybook/angular';
import { IvAutocompleteComponent } from '../autocomplete';
import { IvAutocompleteEmptyComponent } from './autocomplete-empty.component';

const meta: Meta<IvAutocompleteEmptyComponent> = {
  title: 'UI/Autocomplete/Empty',
  component: IvAutocompleteEmptyComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvAutocompleteEmptyComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvAutocompleteComponent, IvAutocompleteEmptyComponent] },
    template: `<iv-autocomplete [open]="true"><iv-autocomplete-empty>No results found</iv-autocomplete-empty></iv-autocomplete>`,
  }),
};
