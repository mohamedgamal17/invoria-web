import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { Globe, Mail, Phone, Search, User } from 'lucide-angular';
import { IvFloatLabelComponent } from '../../float-label';
import { IvTextInputComponent } from './index';

const meta: Meta<IvTextInputComponent> = {
  title: 'UI/Forms/IvTextInput',
  component: IvTextInputComponent,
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
    type: {
      control: { type: 'select' },
      options: ['text', 'email', 'phone', 'url'],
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
    loading: { control: 'boolean' },
    clearable: { control: 'boolean' },
    readonly: { control: 'boolean' },
    disabled: { control: 'boolean' },
    placeholder: { control: 'text' },
    prefix: { control: 'text' },
    suffix: { control: 'text' },
    minLength: { control: 'number' },
    maxLength: { control: 'number' },
    mask: { control: 'text' },
    unmask: { control: 'boolean' },
  },
  args: {
    size: 'md',
    type: 'text',
    placeholder: 'Enter text...',
    value: '',
    valid: null,
    loading: false,
    loadingPos: 'end',
    iconPos: 'start',
    clearable: false,
    readonly: false,
    disabled: false,
    prefix: '',
    suffix: '',
    mask: null,
    unmask: false,
  },
};

export default meta;
type Story = StoryObj<IvTextInputComponent>;

export const Default: Story = {};

export const Sizes: Story = {
  render: () => ({
    template: `
      <div class="flex flex-col gap-3 max-w-sm">
        <iv-text-input size="xs" placeholder="Extra small (xs)" />
        <iv-text-input size="sm" placeholder="Small (sm)" />
        <iv-text-input size="md" placeholder="Medium (md)" />
        <iv-text-input size="lg" placeholder="Large (lg)" />
        <iv-text-input size="xl" placeholder="Extra large (xl)" />
      </div>
    `,
  }),
};

export const Types: Story = {
  render: () => ({
    props: {
      userIcon: User,
      mailIcon: Mail,
      phoneIcon: Phone,
      globeIcon: Globe,
    },
    template: `
      <div class="flex flex-col gap-3 max-w-sm">
        <iv-text-input type="text" [icon]="userIcon" placeholder="Full name" />
        <iv-text-input type="email" [icon]="mailIcon" placeholder="name@company.com" />
        <iv-text-input type="phone" [icon]="phoneIcon" placeholder="+20 100 000 0000" />
        <iv-text-input type="url" [icon]="globeIcon" prefix="https://" placeholder="invoria.app" />
      </div>
    `,
  }),
};

export const ValidationStates: Story = {
  render: () => ({
    template: `
      <div class="flex flex-col gap-3 max-w-sm">
        <iv-text-input [valid]="null" value="Neutral input" />
        <iv-text-input [valid]="true" value="Valid input" />
        <iv-text-input [valid]="false" value="Invalid input" />
      </div>
    `,
  }),
};

export const WithIconsAndAffixes: Story = {
  render: () => ({
    props: { searchIcon: Search, mailIcon: Mail },
    template: `
      <div class="flex flex-col gap-3 max-w-sm">
        <iv-text-input [icon]="searchIcon" iconPos="start" placeholder="Search products..." [clearable]="true" />
        <iv-text-input [icon]="mailIcon" iconPos="end" prefix="to:" suffix="@invoria.io" value="sales" />
      </div>
    `,
  }),
};

export const LoadingReadonlyAndDisabled: Story = {
  render: () => ({
    props: { searchIcon: Search, mailIcon: Mail },
    template: `
      <div class="flex flex-col gap-3 max-w-sm">
        <iv-text-input [loading]="true" loadingPos="end" [icon]="searchIcon" iconPos="start" value="Loading at end with start icon" />
        <iv-text-input [loading]="true" loadingPos="start" [icon]="searchIcon" iconPos="start" value="Loading & icon both at start" />
        <iv-text-input [loading]="true" loadingPos="end" [icon]="mailIcon" iconPos="end" [valid]="true" value="Loading, icon & valid at end" />
        <iv-text-input [readonly]="true" value="Read-only value" [clearable]="true" />
        <iv-text-input [disabled]="true" value="Disabled value" />
      </div>
    `,
  }),
};

export const WithFloatLabel: Story = {
  render: () => ({
    props: { mailIcon: Mail },
    template: `
      <div class="flex flex-col gap-6 pt-4 max-w-sm">
        <iv-float-label variant="over">
          <iv-text-input inputId="text-float-over" placeholder="Enter your name" />
          <label for="text-float-over">Full Name (Over)</label>
        </iv-float-label>

        <iv-float-label variant="on">
          <iv-text-input inputId="text-float-on" type="email" [icon]="mailIcon" iconPos="end" [valid]="true" value="jane@invoria.app" />
          <label for="text-float-on">Email Address (On + Valid)</label>
        </iv-float-label>

        <iv-float-label variant="in">
          <iv-text-input inputId="text-float-in" [valid]="false" value="invalid-value" />
          <label for="text-float-in">Username (In + Invalid)</label>
        </iv-float-label>
      </div>
    `,
  }),
};

export const WithMask: Story = {
  render: () => ({
    props: { phoneIcon: Phone },
    template: `
      <div class="flex flex-col gap-3 max-w-sm">
        <iv-text-input
          type="phone"
          [icon]="phoneIcon"
          mask="(999) 999-9999"
          placeholder="(010) 123-4567"
          [clearable]="true"
        />
        <iv-text-input
          mask="99/99/9999"
          placeholder="DD/MM/YYYY"
          [clearable]="true"
        />
        <iv-text-input
          mask="aaa-9999"
          placeholder="SKU-1234"
          [unmask]="true"
          [clearable]="true"
        />
      </div>
    `,
  }),
};
