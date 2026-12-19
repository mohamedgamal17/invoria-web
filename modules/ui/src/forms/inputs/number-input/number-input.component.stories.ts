import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { Calculator, Hash, LucideAngularModule, Percent } from 'lucide-angular';
import { IvFloatLabelComponent } from '../../float-label';
import { IvInputPrefixComponent, IvInputSuffixComponent } from '../index';
import { IvNumberInputComponent } from './index';

const meta: Meta<IvNumberInputComponent> = {
  title: 'UI/Forms/IvNumberInput',
  component: IvNumberInputComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [
        LucideAngularModule,
        IvFloatLabelComponent,
        IvInputPrefixComponent,
        IvInputSuffixComponent,
      ],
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
  },
  args: {
    size: 'md',
    mode: 'decimal',
    placeholder: '0.00',
    value: null,
    valid: null,
    loading: false,
    loadingPos: 'end',
    clearable: false,
    readonly: false,
    disabled: false,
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
        <iv-number-input mode="integer" placeholder="Integer quantity" [step]="1" [min]="0">
          <iv-input-prefix><lucide-icon [img]="hashIcon" [size]="15" /></iv-input-prefix>
        </iv-number-input>
        <iv-number-input mode="decimal" placeholder="Decimal amount" [step]="0.25">
          <iv-input-prefix><lucide-icon [img]="calcIcon" [size]="15" /></iv-input-prefix>
        </iv-number-input>
      </div>
    `,
  }),
};

export const WithCurrencyAndPercentAffixes: Story = {
  render: () => ({
    props: { percentIcon: Percent },
    template: `
      <div class="flex flex-col gap-3 max-w-sm">
        <iv-number-input mode="decimal" [value]="1250.5" [clearable]="true">
          <iv-input-prefix>EGP</iv-input-prefix>
        </iv-number-input>
        <iv-number-input mode="decimal" [min]="0" [max]="100" [value]="14">
          <iv-input-suffix>
            <lucide-icon [img]="percentIcon" [size]="15" />
            %
          </iv-input-suffix>
        </iv-number-input>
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
        <iv-number-input [loading]="true" loadingPos="end" [value]="42">
          <iv-input-prefix><lucide-icon [img]="calcIcon" [size]="15" /></iv-input-prefix>
        </iv-number-input>
        <iv-number-input [loading]="true" loadingPos="start" [value]="120">
          <iv-input-prefix><lucide-icon [img]="calcIcon" [size]="15" /></iv-input-prefix>
        </iv-number-input>
        <iv-number-input [loading]="true" loadingPos="end" [valid]="true" [value]="14">
          <iv-input-suffix><lucide-icon [img]="percentIcon" [size]="15" /></iv-input-suffix>
        </iv-number-input>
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
          <iv-number-input domId="number-float-over" placeholder="0" mode="integer" />
          <label for="number-float-over">Quantity (Over)</label>
        </iv-float-label>

        <iv-float-label variant="on">
          <iv-number-input domId="number-float-on" [valid]="true" [value]="14">
            <iv-input-suffix>
              <lucide-icon [img]="percentIcon" [size]="15" />
              %
            </iv-input-suffix>
          </iv-number-input>
          <label for="number-float-on">Tax Rate (On + Valid)</label>
        </iv-float-label>

        <iv-float-label variant="in">
          <iv-number-input domId="number-float-in" [valid]="false" [value]="-10" />
          <label for="number-float-in">Unit Price (In + Invalid)</label>
        </iv-float-label>
      </div>
    `,
  }),
};
