import type { Meta, StoryObj } from '@storybook/angular';
import { IvAutocompleteComponent } from '../autocomplete';
import { IvAutocompleteLoadingComponent } from './autocomplete-loading.component';

const meta: Meta<IvAutocompleteLoadingComponent> = {
  title: 'UI/Autocomplete/Loading',
  component: IvAutocompleteLoadingComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvAutocompleteLoadingComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvAutocompleteComponent, IvAutocompleteLoadingComponent] },
    template: `<iv-autocomplete [open]="true" [loading]="true"><iv-autocomplete-loading>Searching...</iv-autocomplete-loading></iv-autocomplete>`,
  }),
};
