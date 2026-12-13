import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { IvRadioGroupComponent, IvRadioOptionComponent } from './index';

const meta: Meta<IvRadioGroupComponent> = {
  title: 'UI/Forms/IvRadioGroup',
  component: IvRadioGroupComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [IvRadioOptionComponent],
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
    label: { control: 'text' },
    value: { control: 'text' },
  },
  args: {
    orientation: 'vertical',
    size: 'md',
    disabled: false,
    required: false,
    label: 'Shipping Method',
    value: 'standard',
  },
};

export default meta;
type Story = StoryObj<IvRadioGroupComponent>;

export const Default: Story = {
  render: (args) => ({
    props: args,
    template: `
      <iv-radio-group
        [label]="label"
        [orientation]="orientation"
        [size]="size"
        [disabled]="disabled"
        [required]="required"
        [(value)]="value"
      >
        <iv-radio-option value="standard" label="Standard" description="Delivered in 3-5 business days" />
        <iv-radio-option value="express" label="Express" description="Delivered in 1-2 business days" />
        <iv-radio-option value="overnight" label="Overnight" description="Next business day delivery" />
      </iv-radio-group>
    `,
  }),
};

export const Horizontal: Story = {
  args: {
    orientation: 'horizontal',
    label: 'Billing Cycle',
    value: 'monthly',
  },
  render: (args) => ({
    props: args,
    template: `
      <iv-radio-group
        [label]="label"
        [orientation]="orientation"
        [size]="size"
        [disabled]="disabled"
        [required]="required"
        [(value)]="value"
      >
        <iv-radio-option value="monthly" label="Monthly" />
        <iv-radio-option value="quarterly" label="Quarterly" />
        <iv-radio-option value="annual" label="Annual" />
      </iv-radio-group>
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    template: `
      <div class="flex flex-col gap-6">
        <iv-radio-group size="xs" orientation="horizontal" label="Extra Small (xs)" value="one">
          <iv-radio-option value="one" label="Option 1" />
          <iv-radio-option value="two" label="Option 2" />
        </iv-radio-group>
        <iv-radio-group size="sm" orientation="horizontal" label="Small (sm)" value="one">
          <iv-radio-option value="one" label="Option 1" />
          <iv-radio-option value="two" label="Option 2" />
        </iv-radio-group>
        <iv-radio-group size="md" orientation="horizontal" label="Medium (md)" value="one">
          <iv-radio-option value="one" label="Option 1" />
          <iv-radio-option value="two" label="Option 2" />
        </iv-radio-group>
        <iv-radio-group size="lg" orientation="horizontal" label="Large (lg)" value="one">
          <iv-radio-option value="one" label="Option 1" />
          <iv-radio-option value="two" label="Option 2" />
        </iv-radio-group>
        <iv-radio-group size="xl" orientation="horizontal" label="Extra Large (xl)" value="one">
          <iv-radio-option value="one" label="Option 1" />
          <iv-radio-option value="two" label="Option 2" />
        </iv-radio-group>
      </div>
    `,
  }),
};

export const RequiredAndDisabled: Story = {
  render: () => ({
    template: `
      <div class="flex flex-col gap-6">
        <iv-radio-group label="Required Selection" [required]="true" value="a">
          <iv-radio-option value="a" label="Choice A" />
          <iv-radio-option value="b" label="Choice B (disabled)" [disabled]="true" />
        </iv-radio-group>
        <iv-radio-group label="Disabled Group" [disabled]="true" value="a">
          <iv-radio-option value="a" label="Choice A" />
          <iv-radio-option value="b" label="Choice B" />
        </iv-radio-group>
      </div>
    `,
  }),
};
