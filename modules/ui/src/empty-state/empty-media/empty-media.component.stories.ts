import type { Meta, StoryObj } from '@storybook/angular';
import { Inbox, LucideAngularModule } from 'lucide-angular';
import { IV_EMPTY_STATE_COMPONENTS, IvEmptyMediaComponent } from '../index';

const meta: Meta<IvEmptyMediaComponent> = {
  title: 'UI/Composites/EmptyState/IvEmptyMedia',
  component: IvEmptyMediaComponent,
  tags: ['autodocs'],
};
export default meta;
export const Default: StoryObj<IvEmptyMediaComponent> = {
  render: () => ({
    props: { inboxIcon: Inbox },
    moduleMetadata: { imports: [...IV_EMPTY_STATE_COMPONENTS, LucideAngularModule] },
    template: `<iv-empty-state><iv-empty-media><lucide-icon [img]="inboxIcon" [size]="20" /></iv-empty-media></iv-empty-state>`,
  }),
};
