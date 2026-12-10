import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular';
import { IvButtonComponent } from '../button';
import { IvToastComponent } from './toast.component';
import { IvToastService } from './toast.service';
import type { IvToastPosition } from './toast.types';

@Component({
  selector: 'iv-toast-demo-trigger',
  standalone: true,
  imports: [IvButtonComponent, IvToastComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col gap-3 p-4">
      <iv-toast [position]="position()" [maxVisible]="maxVisible()" />
      <div class="flex flex-wrap items-center gap-3">
        <iv-button text="Success Toast" variant="primary" (click)="showSuccess()" />
        <iv-button
          text="Warning Toast"
          variant="secondary"
          appearance="outline"
          (click)="showWarning()"
        />
        <iv-button
          text="Error Toast"
          variant="secondary"
          appearance="outline"
          (click)="showError()"
        />
      </div>
      <p class="text-xs text-muted-foreground">
        Current position: <strong>{{ position() }}</strong> (change via Storybook Controls)
      </p>
    </div>
  `,
})
class ToastDemoTriggerComponent {
  position = input<IvToastPosition>('top-right');
  maxVisible = input<number>(5);

  private readonly toastService = inject(IvToastService);

  showSuccess(): void {
    this.toastService.success('Order #ORD-1042 has been confirmed.');
  }

  showWarning(): void {
    this.toastService.warning('Stock is running low for SKU-204.');
  }

  showError(): void {
    this.toastService.error('Unable to save changes. Try again.');
  }
}

const meta: Meta<IvToastComponent> = {
  title: 'UI/Toast',
  component: IvToastComponent,
  tags: ['autodocs'],
  argTypes: {
    position: {
      control: { type: 'select' },
      options: [
        'top-right',
        'top-left',
        'bottom-right',
        'bottom-left',
        'top-center',
        'bottom-center',
      ],
    },
  },
  args: {
    position: 'top-right',
    maxVisible: 5,
  },
};

export default meta;
type Story = StoryObj<IvToastComponent>;

export const Interactive: Story = {
  render: (args) => ({
    moduleMetadata: {
      imports: [ToastDemoTriggerComponent],
    },
    props: args,
    template: `<iv-toast-demo-trigger [position]="position" [maxVisible]="maxVisible" />`,
  }),
};
