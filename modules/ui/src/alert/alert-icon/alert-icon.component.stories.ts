import type { Meta, StoryObj } from '@storybook/angular';
import { LucideAngularModule, Sparkles } from 'lucide-angular';
import { IV_ALERT_COMPONENTS, IvAlertIconComponent } from '../index';

const meta: Meta<IvAlertIconComponent> = {
  title: 'UI/Alert/IvAlertIcon',
  component: IvAlertIconComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvAlertIconComponent>;

export const Default: Story = {
  render: () => ({
    props: { sparklesIcon: Sparkles },
    moduleMetadata: { imports: [...IV_ALERT_COMPONENTS, LucideAngularModule] },
    template: `
      <iv-alert severity="info">
        <iv-alert-icon><lucide-icon [img]="sparklesIcon" [size]="18" /></iv-alert-icon>
        <iv-alert-title>Custom Icon</iv-alert-title>
        <iv-alert-description>Projected custom icon slot.</iv-alert-description>
      </iv-alert>
    `,
  }),
};
