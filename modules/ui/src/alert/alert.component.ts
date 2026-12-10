import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import {
  CircleAlert,
  CircleCheck,
  Info,
  LucideAngularModule,
  TriangleAlert,
  X,
} from 'lucide-angular';
import { IvBaseComponent, type IvIcon } from '../common';
import type { IvAlertSeverity, IvAlertVariant } from './alert.types';

const DEFAULT_ALERT_ICONS: Record<IvAlertSeverity, IvIcon> = {
  info: Info,
  success: CircleCheck,
  warning: TriangleAlert,
  danger: CircleAlert,
  neutral: Info,
};

/**
 * Inline alert / validation message primitive (`iv-alert`).
 * Supports `severity`, `variant`, optional `title`, `message` or projected body,
 * `[ivAlertActions]` slot, and optional `closable` button.
 */
@Component({
  selector: 'iv-alert',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './alert.component.html',
  styleUrl: './alert.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvAlertComponent extends IvBaseComponent {
  severity = input<IvAlertSeverity>('info');
  variant = input<IvAlertVariant>('subtle');
  title = input<string>('');
  message = input<string>('');
  icon = input<IvIcon | null>(null);
  showIcon = input<boolean>(true);
  closable = input<boolean>(false);
  closeAriaLabel = input<string>('Dismiss alert');

  closed = output<void>();

  protected readonly closeIcon = X;

  protected readonly resolvedIcon = computed(
    () => this.icon() ?? DEFAULT_ALERT_ICONS[this.severity()],
  );

  protected readonly alertRole = computed(() =>
    this.severity() === 'danger' || this.severity() === 'warning' ? 'alert' : 'status',
  );

  protected readonly alertClasses = computed(() => {
    const classes = [
      'iv-alert',
      `iv-alert--severity-${this.severity()}`,
      `iv-alert--variant-${this.variant()}`,
    ];

    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }

    return classes.join(' ');
  });
}
