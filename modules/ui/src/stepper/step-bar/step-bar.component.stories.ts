import type { Meta, StoryObj } from '@storybook/angular';
import { Ban, CheckCircle, Clock, LucideAngularModule, PackageCheck, RefreshCw } from 'lucide-angular';
import { IvStepBarComponent } from './step-bar.component';
import {
  IvStepBarCaptionComponent,
  IvStepBarIconComponent,
  IvStepBarItemComponent,
  IvStepBarLabelComponent,
} from '../index';

const meta: Meta<IvStepBarComponent> = {
  title: 'UI/Stepper/IvStepBar',
  component: IvStepBarComponent,
  tags: ['autodocs'],
  argTypes: {
    activeIndex: { control: { type: 'number', min: 0, max: 3 } },
    pulse: { control: 'boolean' },
    clickable: { control: 'boolean' },
  },
  args: {
    activeIndex: 2,
    pulse: true,
    clickable: false,
  },
};

export default meta;
type Story = StoryObj<IvStepBarComponent>;

const stepBarImports = [
  LucideAngularModule,
  IvStepBarComponent,
  IvStepBarItemComponent,
  IvStepBarIconComponent,
  IvStepBarLabelComponent,
  IvStepBarCaptionComponent,
];

export const Default: Story = {
  render: (args) => ({
    props: {
      ...args,
      clockIcon: Clock,
      refreshIcon: RefreshCw,
      packageIcon: PackageCheck,
      checkIcon: CheckCircle,
    },
    moduleMetadata: { imports: stepBarImports },
    template: `
      <iv-step-bar [activeIndex]="activeIndex" [pulse]="pulse" [clickable]="clickable">
        <iv-step-bar-item>
          <iv-step-bar-icon><lucide-icon [img]="clockIcon" [size]="15" /></iv-step-bar-icon>
          <iv-step-bar-label>Pending</iv-step-bar-label>
        </iv-step-bar-item>
        <iv-step-bar-item>
          <iv-step-bar-icon><lucide-icon [img]="refreshIcon" [size]="15" /></iv-step-bar-icon>
          <iv-step-bar-label>Processing</iv-step-bar-label>
        </iv-step-bar-item>
        <iv-step-bar-item>
          <iv-step-bar-icon><lucide-icon [img]="packageIcon" [size]="15" /></iv-step-bar-icon>
          <iv-step-bar-label>Allocating</iv-step-bar-label>
        </iv-step-bar-item>
        <iv-step-bar-item>
          <iv-step-bar-icon><lucide-icon [img]="checkIcon" [size]="15" /></iv-step-bar-icon>
          <iv-step-bar-label>Completed</iv-step-bar-label>
        </iv-step-bar-item>
        <iv-step-bar-caption>Allocating inventory from main warehouse.</iv-step-bar-caption>
      </iv-step-bar>
    `,
  }),
};

export const ErrorState: Story = {
  args: {
    activeIndex: 2,
    pulse: false,
  },
  render: (args) => ({
    props: {
      ...args,
      clockIcon: Clock,
      refreshIcon: RefreshCw,
      banIcon: Ban,
    },
    moduleMetadata: { imports: stepBarImports },
    template: `
      <iv-step-bar [activeIndex]="activeIndex" [pulse]="pulse" [clickable]="clickable">
        <iv-step-bar-item>
          <iv-step-bar-icon><lucide-icon [img]="clockIcon" [size]="15" /></iv-step-bar-icon>
          <iv-step-bar-label>Pending</iv-step-bar-label>
        </iv-step-bar-item>
        <iv-step-bar-item>
          <iv-step-bar-icon><lucide-icon [img]="refreshIcon" [size]="15" /></iv-step-bar-icon>
          <iv-step-bar-label>Processing</iv-step-bar-label>
        </iv-step-bar-item>
        <iv-step-bar-item state="error">
          <iv-step-bar-icon><lucide-icon [img]="banIcon" [size]="15" /></iv-step-bar-icon>
          <iv-step-bar-label>Cancelled</iv-step-bar-label>
        </iv-step-bar-item>
        <iv-step-bar-caption>Order was cancelled before completion.</iv-step-bar-caption>
      </iv-step-bar>
    `,
  }),
};
