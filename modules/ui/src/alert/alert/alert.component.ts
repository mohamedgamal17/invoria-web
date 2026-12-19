import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  input,
  output,
} from '@angular/core';
import {
  CircleAlert,
  CircleCheck,
  Info,
  LucideAngularModule,
  TriangleAlert,
  X,
} from 'lucide-angular';
import { IvBaseComponent, type IvIcon } from '../../common';
import { IvAlertIconComponent } from '../alert-icon/alert-icon.component';
import type { IvAlertSeverity, IvAlertVariant } from '../alert.types';

const DEFAULT_ALERT_ICONS: Record<IvAlertSeverity, IvIcon> = {
  info: Info,
  success: CircleCheck,
  warning: TriangleAlert,
  danger: CircleAlert,
  neutral: Info,
};

/**
 * Composable inline alert primitive (`iv-alert`).
 * Compose with `<iv-alert-icon>`, `<iv-alert-title>`, `<iv-alert-description>`,
 * `<iv-alert-actions>`, or project plain body content directly.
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
  closable = input<boolean>(false);

  closed = output<void>();

  private readonly customIcon = contentChild(IvAlertIconComponent);
  protected readonly closeIcon = X;

  protected readonly hasCustomIcon = computed(() => this.customIcon() !== undefined);
  protected readonly defaultIcon = computed(() => DEFAULT_ALERT_ICONS[this.severity()]);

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
