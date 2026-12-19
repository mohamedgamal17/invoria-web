import type { Meta, StoryObj } from '@storybook/angular';
import { IV_LISTBOX_COMPONENTS, IvListboxComponent } from '../index';

const meta: Meta<IvListboxComponent> = {
  title: 'UI/Forms/IvListbox',
  component: IvListboxComponent,
  tags: ['autodocs'],
  args: {
    multiple: false,
  },
};

export default meta;
type Story = StoryObj<IvListboxComponent>;

export const Default: Story = {
  render: (args) => ({
    props: { ...args, selected: 'active' },
    moduleMetadata: { imports: [...IV_LISTBOX_COMPONENTS] },
    template: `
      <div style="max-width: 18rem;">
        <iv-listbox [(value)]="selected" [multiple]="multiple">
          <iv-option-group>
            <iv-option-group-label>Status</iv-option-group-label>
            <iv-option value="active">Active</iv-option>
            <iv-option value="pending">Pending</iv-option>
            <iv-option value="archived" [disabled]="true">Archived</iv-option>
          </iv-option-group>
        </iv-listbox>
      </div>
    `,
  }),
};

export const Multiple: Story = {
  args: { multiple: true },
  render: (args) => ({
    props: { ...args, selected: ['active', 'pending'] },
    moduleMetadata: { imports: [...IV_LISTBOX_COMPONENTS] },
    template: `
      <div style="max-width: 18rem;">
        <iv-listbox [(value)]="selected" [multiple]="multiple">
          <iv-option value="active">Active</iv-option>
          <iv-option value="pending">Pending</iv-option>
          <iv-option value="closed">Closed</iv-option>
        </iv-listbox>
      </div>
    `,
  }),
};
