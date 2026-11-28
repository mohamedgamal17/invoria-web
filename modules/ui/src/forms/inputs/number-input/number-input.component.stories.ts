import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { Calculator, Hash, Percent } from 'lucide-angular';
import { IvFloatLabelComponent } from '../../float-label';
import { IvNumberInputComponent } from './index';

const meta: Meta<IvNumberInputComponent> = {
  title: 'UI/Forms/IvNumberInput',
  component: IvNumberInputComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [IvFloatLabelComponent],
    }),
  ],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
    },
    mode: {
      control: { type: 'select' },
      options: ['integer', 'decimal'],
    },
    iconPos: {
      control: { type: 'select' },
      options: ['start', 'end'],
    },
    loadingPos: {
      control: { type: 'select' },
      options: ['start', 'end'],
    },
    valid: {
      control: { type: 'select' },
      options: [null, true, false],
    },
    min: { control: 'number' },
    max: { control: 'number' },
    step: { control: 'number' },
    loading: { control: 'boolean' },
    clearable: { control: 'boolean' },
    readonly: { control: 'boolean' },
    disabled: { control: 'boolean' },
    placeholder: { control: 'text' },
    prefix: { control: 'text' },
    suffix: { control: 'text' },
  },
  args: {
    size: 'md',
    mode: 'decimal',
    placeholder: '0.00',
    value: null,
    valid: null,
    loading: false,
    loadingPos: 'end',
    iconPos: 'start',
    clearable: false,
    readonly: false,
    disabled: false,
    prefix: '',
    suffix: '',
  },
};

export default meta;
type Story = StoryObj<IvNumberInputComponent>;

export const Default: Story = {};

export const Modes: Story = {
  render: () => ({
    props: { hashIcon: Hash, calcIcon: Calculator },
    template: `
      <div class="flex flex-col gap-3 max-w-sm">
        <iv-number-input mode="integer" [icon]="hashIcon" placeholder="Integer quantity" [step]="1" [min]="0" />
        <iv-number-input mode="decimal" [icon]="calcIcon" placeholder="Decimal amount" [step]="0.25" />
      </div>
    `,
  }),
};

export const WithCurrencyAndPercentAffixes: Story = {
  render: () => ({
    props: { percentIcon: Percent },
    template: `
      <div class="flex flex-col gap-3 max-w-sm">
        <iv-number-input mode="decimal" prefix="EGP" [value]="1250.5" [clearable]="true" />
        <iv-number-input mode="decimal" [icon]="percentIcon" iconPos="end" suffix="%" [min]="0" [max]="100" [value]="14" />
      </div>
    `,
  }),
};

export const ValidationStates: Story = {
  render: () => ({
    template: `
      <div class="flex flex-col gap-3 max-w-sm">
        <iv-number-input [valid]="null" [value]="10" />
        <iv-number-input [valid]="true" [value]="25" />
        <iv-number-input [valid]="false" [value]="-5" />
      </div>
    `,
  }),
};

export const LoadingReadonlyAndDisabled: Story = {
  render: () => ({
    props: { calcIcon: Calculator, percentIcon: Percent },
    template: `
      <div class="flex flex-col gap-3 max-w-sm">
        <iv-number-input [loading]="true" loadingPos="end" [icon]="calcIcon" iconPos="start" [value]="42" />
        <iv-number-input [loading]="true" loadingPos="start" [icon]="calcIcon" iconPos="start" [value]="120" />
        <iv-number-input [loading]="true" loadingPos="end" [icon]="percentIcon" iconPos="end" [valid]="true" [value]="14" />
        <iv-number-input [readonly]="true" [value]="100" [clearable]="true" />
        <iv-number-input [disabled]="true" [value]="0" />
      </div>
    `,
  }),
};

export const WithFloatLabel: Story = {
  render: () => ({
    props: { percentIcon: Percent },
    template: `
      <div class="flex flex-col gap-6 pt-4 max-w-sm">
        <iv-float-label variant="over">
          <iv-number-input inputId="number-float-over" placeholder="0" mode="integer" />
          <label for="number-float-over">Quantity (Over)</label>
        </iv-float-label>

        <iv-float-label variant="on">
          <iv-number-input inputId="number-float-on" [icon]="percentIcon" iconPos="end" [valid]="true" [value]="14" />
          <label for="number-float-on">Tax Rate (On + Valid)</label>
        </iv-float-label>

        <iv-float-label variant="in">
          <iv-number-input inputId="number-float-in" [valid]="false" [value]="-10" />
          <label for="number-float-in">Unit Price (In + Invalid)</label>
        </iv-float-label>
      </div>
    `,
  }),
};
