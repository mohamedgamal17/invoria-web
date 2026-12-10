import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { Trash2 } from 'lucide-angular';
import { IvButtonComponent } from '../../button';
import { ConfirmDialogComponent } from './confirm-dialog.component';
import { ConfirmDialogService } from './confirm-dialog.service';

@Component({
  selector: 'app-confirm-dialog-story-host',
  standalone: true,
  imports: [IvButtonComponent, ConfirmDialogComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-wrap items-center gap-3 p-6">
      <iv-button text="Open Standard Confirm" (click)="openStandard()" />
      <iv-button
        variant="primary"
        appearance="outline"
        [icon]="trashIcon"
        text="Open Danger Confirm"
        (click)="openDanger()"
      />
      @if (lastResult() !== null) {
        <span class="text-sm text-muted-foreground">
          Last choice: {{ lastResult() ? 'Confirmed' : 'Cancelled' }}
        </span>
      }
      <app-confirm-dialog />
    </div>
  `,
})
class ConfirmDialogStoryHostComponent {
  private readonly confirmDialog = inject(ConfirmDialogService);
  protected readonly trashIcon = Trash2;
  protected readonly lastResult = signal<boolean | null>(null);

  openStandard(): void {
    this.confirmDialog
      .confirm({
        header: 'Confirm Action',
        message: 'Are you sure you want to proceed with this update?',
        acceptLabel: 'Proceed',
      })
      .subscribe((accepted) => this.lastResult.set(accepted));
  }

  openDanger(): void {
    this.confirmDialog
      .confirm({
        header: 'Delete Product',
        message: 'This action cannot be undone. Permanently remove this product?',
        severity: 'danger',
        acceptLabel: 'Delete',
      })
      .subscribe((accepted) => this.lastResult.set(accepted));
  }
}

const meta: Meta<ConfirmDialogComponent> = {
  title: 'UI/ConfirmDialog',
  component: ConfirmDialogComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [ConfirmDialogStoryHostComponent],
    }),
  ],
};

export default meta;
type Story = StoryObj<ConfirmDialogComponent>;

export const Default: Story = {
  render: () => ({
    template: `<app-confirm-dialog-story-host />`,
  }),
};
