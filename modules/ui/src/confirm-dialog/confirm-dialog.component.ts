import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  ViewEncapsulation,
} from '@angular/core';
import { AlertTriangle, LucideAngularModule } from 'lucide-angular';
import { IvButtonComponent } from '../button';
import type { IvIcon } from '../common';
import { IV_DIALOG_COMPONENTS } from '../dialog';
import {
  IvConfirmDialogService,
  type IvConfirmDialogSeverity,
} from './confirm-dialog.service';

interface SeverityVisualStyle {
  badgeBackground: string;
  badgeColor: string;
  acceptButtonClass: string;
}

const DEFAULT_VISUAL: SeverityVisualStyle = {
  badgeBackground: 'var(--iv-color-primary-subtle)',
  badgeColor: 'var(--iv-color-primary)',
  acceptButtonClass: '',
};

const SEVERITY_VISUALS: Partial<Record<IvConfirmDialogSeverity, SeverityVisualStyle>> = {
  danger: {
    badgeBackground: 'var(--iv-color-danger-subtle)',
    badgeColor: 'var(--iv-color-danger)',
    acceptButtonClass: 'iv-confirm-dialog__danger-btn',
  },
  warn: {
    badgeBackground: 'var(--iv-color-warning-subtle)',
    badgeColor: 'var(--iv-color-warning)',
    acceptButtonClass: 'iv-confirm-dialog__warn-btn',
  },
  success: {
    badgeBackground: 'var(--iv-color-success-subtle)',
    badgeColor: 'var(--iv-color-success)',
    acceptButtonClass: '',
  },
};

/**
 * Single app-wide confirmation dialog host rendered in `app.html`.
 * Built with `<iv-dialog>` and `<iv-button>` (zero PrimeNG dependencies).
 */
@Component({
  selector: 'iv-confirm-dialog',
  imports: [IV_DIALOG_COMPONENTS, IvButtonComponent, LucideAngularModule],
  styleUrl: './confirm-dialog.component.scss',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './confirm-dialog.component.html',
})
export class IvConfirmDialogComponent {
  private readonly confirmDialogService = inject(IvConfirmDialogService);

  protected readonly activeRequest = this.confirmDialogService.activeRequest;
  protected readonly isOpen = computed(() => this.activeRequest() !== null);

  protected readonly resolvedIcon = computed<IvIcon>(
    () => this.activeRequest()?.options.icon ?? AlertTriangle,
  );

  protected readonly visualStyle = computed<SeverityVisualStyle>(() => {
    const severity = this.activeRequest()?.options.severity;
    return (severity && SEVERITY_VISUALS[severity]) || DEFAULT_VISUAL;
  });

  onAccept(): void {
    this.confirmDialogService.accept();
  }

  onReject(): void {
    this.confirmDialogService.reject();
  }

  onVisibleChange(visible: boolean): void {
    if (!visible) {
      this.confirmDialogService.handleDialogHidden();
    }
  }
}
