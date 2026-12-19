import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import {
  IvRadioGroupComponent,
  IvRadioGroupLabelComponent,
  IvRadioOptionComponent,
  IvRadioOptionDescriptionComponent,
  IvRadioOptionLabelComponent,
} from '../index';

const meta: Meta<IvRadioGroupComponent> = {
  title: 'UI/Forms/IvRadioGroup',
  component: IvRadioGroupComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [
        IvRadioGroupLabelComponent,
        IvRadioOptionComponent,
        IvRadioOptionLabelComponent,
        IvRadioOptionDescriptionComponent,
      ],
    }),
  ],
  argTypes: {
    orientation: {
      control: { type: 'select' },
      options: ['vertical', 'horizontal'],
    },
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
    },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
    value: { control: 'text' },
  },
  args: {
    orientation: 'vertical',
    size: 'md',
    disabled: false,
    required: false,
    value: 'standard',
  },
};

export default meta;
type Story = StoryObj<IvRadioGroupComponent>;

export const Default: Story = {
  render: (args) => ({
    props: { ...args, labelText: 'Shipping Method' },
    template: `
      <iv-radio-group
        [orientation]="orientation"
        [size]="size"
        [disabled]="disabled"
        [required]="required"
        [(value)]="value"
      >
        <iv-radio-group-label>{{ labelText }}</iv-radio-group-label>
        <iv-radio-option value="standard">
          <iv-radio-option-label>Standard</iv-radio-option-label>
          <iv-radio-option-description>Delivered in 3-5 business days</iv-radio-option-description>
        </iv-radio-option>
        <iv-radio-option value="express">
          <iv-radio-option-label>Express</iv-radio-option-label>
          <iv-radio-option-description>Delivered in 1-2 business days</iv-radio-option-description>
        </iv-radio-option>
        <iv-radio-option value="overnight">
          <iv-radio-option-label>Overnight</iv-radio-option-label>
          <iv-radio-option-description>Next business day delivery</iv-radio-option-description>
        </iv-radio-option>
      </iv-radio-group>
    `,
  }),
};

export const Horizontal: Story = {
  args: {
    orientation: 'horizontal',
    value: 'monthly',
  },
  render: (args) => ({
    props: { ...args, labelText: 'Billing Cycle' },
    template: `
      <iv-radio-group
        [orientation]="orientation"
        [size]="size"
        [disabled]="disabled"
        [required]="required"
        [(value)]="value"
      >
        <iv-radio-group-label>{{ labelText }}</iv-radio-group-label>
        <iv-radio-option value="monthly">
          <iv-radio-option-label>Monthly</iv-radio-option-label>
        </iv-radio-option>
        <iv-radio-option value="quarterly">
          <iv-radio-option-label>Quarterly</iv-radio-option-label>
        </iv-radio-option>
        <iv-radio-option value="annual">
          <iv-radio-option-label>Annual</iv-radio-option-label>
        </iv-radio-option>
      </iv-radio-group>
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    template: `
      <div class="flex flex-col gap-6">
        <iv-radio-group size="xs" orientation="horizontal" value="one">
          <iv-radio-group-label>Extra Small (xs)</iv-radio-group-label>
          <iv-radio-option value="one">
            <iv-radio-option-label>Option 1</iv-radio-option-label>
          </iv-radio-option>
          <iv-radio-option value="two">
            <iv-radio-option-label>Option 2</iv-radio-option-label>
          </iv-radio-option>
        </iv-radio-group>
        <iv-radio-group size="sm" orientation="horizontal" value="one">
          <iv-radio-group-label>Small (sm)</iv-radio-group-label>
          <iv-radio-option value="one">
            <iv-radio-option-label>Option 1</iv-radio-option-label>
          </iv-radio-option>
          <iv-radio-option value="two">
            <iv-radio-option-label>Option 2</iv-radio-option-label>
          </iv-radio-option>
        </iv-radio-group>
        <iv-radio-group size="md" orientation="horizontal" value="one">
          <iv-radio-group-label>Medium (md)</iv-radio-group-label>
          <iv-radio-option value="one">
            <iv-radio-option-label>Option 1</iv-radio-option-label>
          </iv-radio-option>
          <iv-radio-option value="two">
            <iv-radio-option-label>Option 2</iv-radio-option-label>
          </iv-radio-option>
        </iv-radio-group>
        <iv-radio-group size="lg" orientation="horizontal" value="one">
          <iv-radio-group-label>Large (lg)</iv-radio-group-label>
          <iv-radio-option value="one">
            <iv-radio-option-label>Option 1</iv-radio-option-label>
          </iv-radio-option>
          <iv-radio-option value="two">
            <iv-radio-option-label>Option 2</iv-radio-option-label>
          </iv-radio-option>
        </iv-radio-group>
        <iv-radio-group size="xl" orientation="horizontal" value="one">
          <iv-radio-group-label>Extra Large (xl)</iv-radio-group-label>
          <iv-radio-option value="one">
            <iv-radio-option-label>Option 1</iv-radio-option-label>
          </iv-radio-option>
          <iv-radio-option value="two">
            <iv-radio-option-label>Option 2</iv-radio-option-label>
          </iv-radio-option>
        </iv-radio-group>
      </div>
    `,
  }),
};

export const RequiredAndDisabled: Story = {
  render: () => ({
    template: `
      <div class="flex flex-col gap-6">
        <iv-radio-group [required]="true" value="a">
          <iv-radio-group-label>Required Selection</iv-radio-group-label>
          <iv-radio-option value="a">
            <iv-radio-option-label>Choice A</iv-radio-option-label>
          </iv-radio-option>
          <iv-radio-option value="b" [disabled]="true">
            <iv-radio-option-label>Choice B (disabled)</iv-radio-option-label>
          </iv-radio-option>
        </iv-radio-group>
        <iv-radio-group [disabled]="true" value="a">
          <iv-radio-group-label>Disabled Group</iv-radio-group-label>
          <iv-radio-option value="a">
            <iv-radio-option-label>Choice A</iv-radio-option-label>
          </iv-radio-option>
          <iv-radio-option value="b">
            <iv-radio-option-label>Choice B</iv-radio-option-label>
          </iv-radio-option>
        </iv-radio-group>
      </div>
    `,
  }),
};
