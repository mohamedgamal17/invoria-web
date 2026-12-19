import type { Meta, StoryObj } from '@storybook/angular';
import { LucideAngularModule, Mail } from 'lucide-angular';
import { IvLabelComponent } from '../label';
import { IvLabelTextComponent } from '../label-text';
import { IvLabelIconComponent } from './label-icon.component';

const meta: Meta<IvLabelIconComponent> = {
  title: 'UI/Label/Icon',
  component: IvLabelIconComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvLabelIconComponent>;

export const Default: Story = {
  render: () => ({
    props: { mailIcon: Mail },
    moduleMetadata: {
      imports: [IvLabelComponent, IvLabelIconComponent, IvLabelTextComponent, LucideAngularModule],
    },
    template: `
      <iv-label>
        <iv-label-icon><lucide-icon [img]="mailIcon" [size]="14" /></iv-label-icon>
        <iv-label-text>Email</iv-label-text>
      </iv-label>
    `,
  }),
};
