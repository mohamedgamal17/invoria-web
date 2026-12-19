import type { Meta, StoryObj } from '@storybook/angular';
import { IvStepBarCaptionComponent } from './step-bar-caption.component';

const meta: Meta<IvStepBarCaptionComponent> = {
  title: 'UI/Stepper/StepBarCaption',
  component: IvStepBarCaptionComponent,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<IvStepBarCaptionComponent>;

export const Default: Story = {
  render: () => ({
    moduleMetadata: { imports: [IvStepBarCaptionComponent] },
    template: `<iv-step-bar-caption>Current stage: Processing</iv-step-bar-caption>`,
  }),
};
