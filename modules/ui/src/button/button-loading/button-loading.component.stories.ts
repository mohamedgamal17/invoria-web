import type { Meta, StoryObj } from '@storybook/angular';
import { LoaderCircle, LucideAngularModule } from 'lucide-angular';
import { IvButtonComponent } from '../button';
import { IvButtonLoadingComponent } from './button-loading.component';

const meta: Meta<IvButtonLoadingComponent> = {
  title: 'UI/Button/Loading',
  component: IvButtonLoadingComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvButtonLoadingComponent>;

export const Default: Story = {
  render: () => ({
    props: { loaderIcon: LoaderCircle },
    moduleMetadata: {
      imports: [IvButtonComponent, IvButtonLoadingComponent, LucideAngularModule],
    },
    template: `
      <iv-button [loading]="true">
        <iv-button-loading>
          <lucide-icon [img]="loaderIcon" [size]="16" class="iv-btn__spinner" aria-hidden="true" />
          <span>Saving...</span>
        </iv-button-loading>
        Save
      </iv-button>
    `,
  }),
};
