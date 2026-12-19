import type { Meta, StoryObj } from '@storybook/angular';
import { LucideAngularModule, Users } from 'lucide-angular';
import { IvTagComponent } from '../../../tag';
import { IV_ITEM_COMPONENTS, IvItemComponent } from '../index';

const meta: Meta<IvItemComponent> = {
  title: 'UI/Common/IvItem',
  component: IvItemComponent,
  tags: ['autodocs'],
  args: {
    variant: 'default',
    active: false,
    interactive: true,
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<IvItemComponent>;

export const Default: Story = {
  render: (args) => ({
    props: { ...args, usersIcon: Users },
    moduleMetadata: {
      imports: [...IV_ITEM_COMPONENTS, LucideAngularModule, IvTagComponent],
    },
    template: `
      <div style="max-width: 24rem;">
        <iv-item [variant]="variant" [active]="active" [interactive]="interactive" [disabled]="disabled">
          <iv-item-media><lucide-icon [img]="usersIcon" [size]="18" /></iv-item-media>
          <iv-item-content>
            <iv-item-title>Customers</iv-item-title>
            <iv-item-description>Active wholesale accounts</iv-item-description>
          </iv-item-content>
          <iv-item-trailing><iv-tag tone="primary" size="sm">24</iv-tag></iv-item-trailing>
        </iv-item>
      </div>
    `,
  }),
};

export const OutlinedActive: Story = {
  render: () => ({
    props: { usersIcon: Users },
    moduleMetadata: {
      imports: [...IV_ITEM_COMPONENTS, LucideAngularModule],
    },
    template: `
      <div style="max-width: 24rem;">
        <iv-item variant="outlined" [active]="true">
          <iv-item-media><lucide-icon [img]="usersIcon" [size]="18" /></iv-item-media>
          <iv-item-content>
            <iv-item-title>Selected Account</iv-item-title>
            <iv-item-description>Click to inspect profile</iv-item-description>
          </iv-item-content>
        </iv-item>
      </div>
    `,
  }),
};
