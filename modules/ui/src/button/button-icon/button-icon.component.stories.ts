import type { Meta, StoryObj } from '@storybook/angular';
import { LucideAngularModule, Plus } from 'lucide-angular';
import { IvButtonComponent } from '../button';
import { IvButtonLabelComponent } from '../button-label';
import { IvButtonIconComponent } from './button-icon.component';

const meta: Meta<IvButtonIconComponent> = {
  title: 'UI/Button/Icon',
  component: IvButtonIconComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvButtonIconComponent>;

export const Default: Story = {
  render: () => ({
    props: { plusIcon: Plus },
    moduleMetadata: {
      imports: [IvButtonComponent, IvButtonIconComponent, IvButtonLabelComponent, LucideAngularModule],
    },
    template: `
      <iv-button>
        <iv-button-icon><lucide-icon [img]="plusIcon" [size]="16" /></iv-button-icon>
        <iv-button-label>Create Item</iv-button-label>
      </iv-button>
    `,
  }),
};
