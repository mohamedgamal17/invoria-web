import type { Meta, StoryObj } from '@storybook/angular';
import { LucideAngularModule, TrendingUp } from 'lucide-angular';
import { IV_STAT_CARD_COMPONENTS, IvStatCardComponent } from '../index';

const meta: Meta<IvStatCardComponent> = {
  title: 'UI/Composites/IvStatCard',
  component: IvStatCardComponent,
  tags: ['autodocs'],
  args: { tone: 'success', loading: false },
};
export default meta;
export const Default: StoryObj<IvStatCardComponent> = {
  render: (args) => ({
    props: { ...args, trendIcon: TrendingUp },
    moduleMetadata: { imports: [...IV_STAT_CARD_COMPONENTS, LucideAngularModule] },
    template: `
      <div style="max-width: 18rem;">
        <iv-stat-card [tone]="tone" [loading]="loading">
          <iv-stat-label>Monthly Revenue</iv-stat-label>
          <iv-stat-value>124,800</iv-stat-value>
          <iv-stat-trend>+12.4% vs last month</iv-stat-trend>
          <iv-stat-media><lucide-icon [img]="trendIcon" [size]="20" /></iv-stat-media>
        </iv-stat-card>
      </div>
    `,
  }),
};
