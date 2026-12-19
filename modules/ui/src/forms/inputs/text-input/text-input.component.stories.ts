import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { Globe, LucideAngularModule, Mail, Phone, Search, User } from 'lucide-angular';
import { IvFloatLabelComponent } from '../../float-label';
import { IvInputPrefixComponent, IvInputSuffixComponent } from '../index';
import { IvTextInputComponent } from './index';

const meta: Meta<IvTextInputComponent> = {
  title: 'UI/Forms/IvTextInput',
  component: IvTextInputComponent,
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
    type: {
      control: { type: 'select' },
      options: ['text', 'email', 'phone', 'url'],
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
    clearable: false,
    readonly: false,
    disabled: false,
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
        <iv-text-input type="text" placeholder="Full name">
          <iv-input-prefix><lucide-icon [img]="userIcon" [size]="15" /></iv-input-prefix>
        </iv-text-input>
        <iv-text-input type="email" placeholder="name@company.com">
          <iv-input-prefix><lucide-icon [img]="mailIcon" [size]="15" /></iv-input-prefix>
        </iv-text-input>
        <iv-text-input type="phone" placeholder="+20 100 000 0000">
          <iv-input-prefix><lucide-icon [img]="phoneIcon" [size]="15" /></iv-input-prefix>
        </iv-text-input>
        <iv-text-input type="url" placeholder="invoria.app">
          <iv-input-prefix>
            <lucide-icon [img]="globeIcon" [size]="15" />
            https://
          </iv-input-prefix>
        </iv-text-input>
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
        <iv-text-input placeholder="Search products..." [clearable]="true">
          <iv-input-prefix><lucide-icon [img]="searchIcon" [size]="15" /></iv-input-prefix>
        </iv-text-input>
        <iv-text-input value="sales">
          <iv-input-prefix>to:</iv-input-prefix>
          <iv-input-suffix>
            <lucide-icon [img]="mailIcon" [size]="15" />
            @invoria.io
          </iv-input-suffix>
        </iv-text-input>
      </div>
    `,
  }),
};

export const LoadingReadonlyAndDisabled: Story = {
  render: () => ({
    props: { searchIcon: Search, mailIcon: Mail },
    template: `
      <div class="flex flex-col gap-3 max-w-sm">
        <iv-text-input [loading]="true" loadingPos="end" value="Loading at end with start icon">
          <iv-input-prefix><lucide-icon [img]="searchIcon" [size]="15" /></iv-input-prefix>
        </iv-text-input>
        <iv-text-input [loading]="true" loadingPos="start" value="Loading & icon both at start">
          <iv-input-prefix><lucide-icon [img]="searchIcon" [size]="15" /></iv-input-prefix>
        </iv-text-input>
        <iv-text-input [loading]="true" loadingPos="end" [valid]="true" value="Loading, icon & valid at end">
          <iv-input-suffix><lucide-icon [img]="mailIcon" [size]="15" /></iv-input-suffix>
        </iv-text-input>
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
          <iv-text-input domId="text-float-over" placeholder="Enter your name" />
          <label for="text-float-over">Full Name (Over)</label>
        </iv-float-label>

        <iv-float-label variant="on">
          <iv-text-input domId="text-float-on" type="email" [valid]="true" value="jane@invoria.app">
            <iv-input-suffix><lucide-icon [img]="mailIcon" [size]="15" /></iv-input-suffix>
          </iv-text-input>
          <label for="text-float-on">Email Address (On + Valid)</label>
        </iv-float-label>

        <iv-float-label variant="in">
          <iv-text-input domId="text-float-in" [valid]="false" value="invalid-value" />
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
          mask="(999) 999-9999"
          placeholder="(010) 123-4567"
          [clearable]="true"
        >
          <iv-input-prefix><lucide-icon [img]="phoneIcon" [size]="15" /></iv-input-prefix>
        </iv-text-input>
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
