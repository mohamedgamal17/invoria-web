import type { Meta, StoryObj } from '@storybook/angular';
import { IvCardComponent } from '../index';

const meta: Meta<IvCardComponent> = {
  title: 'UI/IvCard',
  component: IvCardComponent,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'outlined', 'elevated', 'filled', 'ghost'],
    },
    size: {
      control: { type: 'select' },
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
    },
    padding: {
      control: { type: 'select' },
      options: ['none', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
    styleClass: { control: 'text' },
    ariaLabel: { control: 'text' },
  },
  args: {
    variant: 'default',
    size: 'md',
    padding: 'md',
    styleClass: '',
    ariaLabel: '',
  },
};

export default meta;
type Story = StoryObj<IvCardComponent>;

export const Default: Story = {
  render: (args) => ({
    props: args,
    template: `
      <iv-card [variant]="variant" [size]="size" [padding]="padding" [styleClass]="styleClass" [ariaLabel]="ariaLabel">
        <h3 class="font-semibold text-foreground">Default Card</h3>
        <p class="text-muted-foreground">A token-driven card primitive supporting variant, size, and padding.</p>
      </iv-card>
    `,
  }),
};

export const Variants: Story = {
  render: () => ({
    template: `
      <div class="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <iv-card variant="default">
          <div class="font-semibold text-foreground">Default</div>
          <p class="text-muted-foreground">Surface background, border, and subtle shadow.</p>
        </iv-card>
        <iv-card variant="outlined">
          <div class="font-semibold text-foreground">Outlined</div>
          <p class="text-muted-foreground">Surface background with border and no shadow.</p>
        </iv-card>
        <iv-card variant="elevated">
          <div class="font-semibold text-foreground">Elevated</div>
          <p class="text-muted-foreground">Surface background with elevated shadow.</p>
        </iv-card>
        <iv-card variant="filled">
          <div class="font-semibold text-foreground">Filled</div>
          <p class="text-muted-foreground">Subtle tinted surface without border or shadow.</p>
        </iv-card>
        <iv-card variant="ghost">
          <div class="font-semibold text-foreground">Ghost</div>
          <p class="text-muted-foreground">Transparent container with spacing and radius.</p>
        </iv-card>
      </div>
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    template: `
      <div class="flex flex-col gap-4">
        <iv-card size="xs" variant="outlined">Size: xs (compact radius, font, and gap)</iv-card>
        <iv-card size="sm" variant="outlined">Size: sm</iv-card>
        <iv-card size="md" variant="outlined">Size: md (default)</iv-card>
        <iv-card size="lg" variant="outlined">Size: lg</iv-card>
        <iv-card size="xl" variant="outlined">Size: xl (large radius, font, and gap)</iv-card>
      </div>
    `,
  }),
};

export const Paddings: Story = {
  render: () => ({
    template: `
      <div class="flex flex-col gap-4">
        <iv-card padding="none" variant="outlined">Padding: none</iv-card>
        <iv-card padding="xs" variant="outlined">Padding: xs</iv-card>
        <iv-card padding="sm" variant="outlined">Padding: sm</iv-card>
        <iv-card padding="md" variant="outlined">Padding: md (default)</iv-card>
        <iv-card padding="lg" variant="outlined">Padding: lg</iv-card>
        <iv-card padding="xl" variant="outlined">Padding: xl</iv-card>
      </div>
    `,
  }),
};

export const WithHeaderAndFooter: Story = {
  render: () => ({
    template: `
      <iv-card variant="elevated" size="lg" padding="lg">
        <div ivCardHeader class="border-b border-border pb-2 font-semibold text-foreground">
          Order Summary
        </div>
        <p class="text-muted-foreground">
          Use <code>ivCardHeader</code> and <code>ivCardFooter</code> attributes to project structured sections.
        </p>
        <div ivCardFooter class="border-t border-border pt-2 text-sm text-muted-foreground">
          Updated just now
        </div>
      </iv-card>
    `,
  }),
};
