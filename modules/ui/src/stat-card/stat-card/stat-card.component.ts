import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { IvCardComponent } from '../../card';
import { IvBaseComponent } from '../../common';
import { IvSkeletonComponent } from '../../skeleton';

export type IvStatTone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger';

/**
 * Composable KPI/metric card (`iv-stat-card`).
 * Compose with `<iv-stat-label>`, `<iv-stat-value>`, `<iv-stat-trend>`,
 * `<iv-stat-media>`, and `<iv-stat-footer>`.
 */
@Component({
  selector: 'iv-stat-card',
  standalone: true,
  imports: [IvCardComponent, IvSkeletonComponent],
  templateUrl: './stat-card.component.html',
  styleUrl: './stat-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.id]': 'domId() || null',
  },
})
export class IvStatCardComponent extends IvBaseComponent {
  tone = input<IvStatTone>('primary');
  loading = input<boolean>(false);

  protected readonly hostClasses = computed(() => `iv-stat-card iv-stat-card--tone-${this.tone()}`);
  protected readonly cardClasses = computed(() => this.extraStyleClass() ?? '');
}
