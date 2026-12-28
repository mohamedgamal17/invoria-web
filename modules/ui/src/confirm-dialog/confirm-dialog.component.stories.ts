import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { LucideAngularModule, Trash2 } from 'lucide-angular';
import { IV_BUTTON_COMPONENTS } from '../button';
import { IvConfirmDialogComponent } from './confirm-dialog.component';
import { IvConfirmDialogService } from './confirm-dialog.service';

@Component({
  selector: 'iv-confirm-dialog-story-host',
  imports: [LucideAngularModule, IV_BUTTON_COMPONENTS, IvConfirmDialogComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-wrap items-center gap-3 p-6">
      <iv-button (click)="openStandard()">
        <iv-button-label>Open Standard Confirm</iv-button-label>
      </iv-button>
      <iv-button
        variant="primary"
        appearance="outline"
        (click)="openDanger()"
      >
        <iv-button-icon>
          <lucide-icon [img]="trashIcon" [size]="16" aria-hidden="true" />
        </iv-button-icon>
        <iv-button-label>Open Danger Confirm</iv-button-label>
      </iv-button>
      @if (lastResult() !== null) {
        <span class="text-sm text-muted-foreground">
          Last choice: {{ lastResult() ? 'Confirmed' : 'Cancelled' }}
        </span>
      }
      <iv-confirm-dialog />
    </div>
  `,
})
class ConfirmDialogStoryHostComponent {
  private readonly confirmDialog = inject(IvConfirmDialogService);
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

const meta: Meta<IvConfirmDialogComponent> = {
  title: 'UI/ConfirmDialog',
  component: IvConfirmDialogComponent,
  tags: ['autodocs'],
  decorators: [
    moduleMetadata({
      imports: [ConfirmDialogStoryHostComponent],
    }),
  ],
};

export default meta;
type Story = StoryObj<IvConfirmDialogComponent>;

export const Default: Story = {
  render: () => ({
    template: `<iv-confirm-dialog-story-host />`,
  }),
};
