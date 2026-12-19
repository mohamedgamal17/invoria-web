import type { Meta, StoryObj } from '@storybook/angular';
import { LucideAngularModule, User } from 'lucide-angular';
import { IV_ITEM_COMPONENTS, IvItemMediaComponent } from '../index';

const meta: Meta<IvItemMediaComponent> = {
  title: 'UI/Common/Item/IvItemMedia',
  component: IvItemMediaComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvItemMediaComponent>;

export const Default: Story = {
  render: () => ({
    props: { userIcon: User },
    moduleMetadata: { imports: [...IV_ITEM_COMPONENTS, LucideAngularModule] },
    template: `
      <iv-item variant="outlined">
        <iv-item-media><lucide-icon [img]="userIcon" [size]="18" /></iv-item-media>
        <iv-item-content><iv-item-title>Media slot</iv-item-title></iv-item-content>
      </iv-item>
    `,
  }),
};
