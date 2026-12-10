import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { LucideAngularModule, type LucideIconData } from 'lucide-angular';
import { formatNumber } from '@invoria/utils';
import { IvCardComponent } from '../../card';

export type KpiTone = 'primary' | 'success' | 'warning' | 'danger';

const TONE_ICON_STYLES: Record<KpiTone, { background: string; color: string }> = {
  primary: {
    background: 'var(--iv-color-primary-subtle)',
    color: 'var(--iv-color-primary)',
  },
  success: {
    background: 'var(--iv-color-success-subtle)',
    color: 'var(--iv-color-success)',
  },
  warning: {
    background: 'var(--iv-color-warning-subtle)',
    color: 'var(--iv-color-warning)',
  },
  danger: {
    background: 'var(--iv-color-danger-subtle)',
    color: 'var(--iv-color-danger)',
  },
};

/**
 * Headline metric tile used by the dashboard and the report pages.
 *
 * @deprecated Composite UI components in `src/ui/` are deprecated and will be
 * removed in a future release.
 */
@Component({
  selector: 'app-kpi-card',
  standalone: true,
  imports: [IvCardComponent, LucideAngularModule],
  styleUrl: '../_shared/composite-patterns.scss',
  templateUrl: './kpi-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KpiCardComponent {
  title = input.required<string>();
  value = input.required<string | number>();
  hint = input('');
  tone = input<KpiTone>('primary');
  loading = input(false);
  icon = input<LucideIconData | null>(null);
  iconSize = input(24);

  protected readonly iconToneStyle = computed(() => TONE_ICON_STYLES[this.tone()]);

  protected readonly displayValue = computed(() => {
    const rawValue = this.value();
    if (typeof rawValue === 'number') {
      return formatNumber(rawValue);
    }
    return rawValue;
  });
}
