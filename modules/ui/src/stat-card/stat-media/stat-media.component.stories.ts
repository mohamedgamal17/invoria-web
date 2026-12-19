import type { Meta, StoryObj } from '@storybook/angular';
import { LucideAngularModule, Wallet } from 'lucide-angular';
import { IV_STAT_CARD_COMPONENTS, IvStatMediaComponent } from '../index';
const meta: Meta<IvStatMediaComponent> = { title: 'UI/Composites/StatCard/IvStatMedia', component: IvStatMediaComponent, tags: ['autodocs'] };
export default meta;
export const Default: StoryObj<IvStatMediaComponent> = { render: () => ({ props: { walletIcon: Wallet }, moduleMetadata: { imports: [...IV_STAT_CARD_COMPONENTS, LucideAngularModule] }, template: `<iv-stat-card><iv-stat-media><lucide-icon [img]="walletIcon" [size]="20" /></iv-stat-media></iv-stat-card>` }) };
