import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { AlertTriangle, LucideAngularModule } from 'lucide-angular';
import { IvButtonComponent } from '../../button';
import { IvDialogComponent } from '../../dialog';
import { resolveLucideIcon } from '../_shared/icon-resolver';
import { ConfirmDialogService, type ConfirmDialogSeverity } from './confirm-dialog.service';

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

const SEVERITY_VISUALS: Partial<Record<ConfirmDialogSeverity, SeverityVisualStyle>> = {
  danger: {
    badgeBackground: 'var(--iv-color-danger-subtle)',
    badgeColor: 'var(--iv-color-danger)',
    acceptButtonClass: 'iv-danger-btn',
  },
  warn: {
    badgeBackground: 'var(--iv-color-warning-subtle)',
    badgeColor: 'var(--iv-color-warning)',
    acceptButtonClass: 'iv-warn-btn',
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
 *
 * @deprecated Composite UI components in `src/ui/` are deprecated and will be
 * removed in a future release. Prefer `<iv-dialog>` directly in new screens.
 */
@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [IvDialogComponent, IvButtonComponent, LucideAngularModule],
  styleUrl: '../_shared/composite-patterns.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './confirm-dialog.component.html',
})
export class ConfirmDialogComponent {
  private readonly confirmDialogService = inject(ConfirmDialogService);

  protected readonly activeRequest = this.confirmDialogService.activeRequest;
  protected readonly isOpen = computed(() => this.activeRequest() !== null);

  protected readonly resolvedIcon = computed(() =>
    resolveLucideIcon(this.activeRequest()?.options.icon, AlertTriangle),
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
