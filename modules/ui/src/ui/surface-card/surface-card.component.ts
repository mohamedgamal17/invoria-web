import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { IvCardComponent } from '../../card';

/**
 * Standard elevated surface wrapper built on `<iv-card>`.
 *
 * @deprecated Composite UI components in `src/ui/` are deprecated and will be
 * removed in a future release. Prefer `<iv-card>` directly in new screens.
 */
@Component({
  selector: 'app-surface-card',
  standalone: true,
  imports: [IvCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './surface-card.component.html',
})
export class SurfaceCardComponent {
  tone = input<'neutral' | 'accent'>('neutral');

  protected readonly cardVariant = computed(() =>
    this.tone() === 'accent' ? 'elevated' : 'outlined',
  );

  protected readonly cardStyleClass = computed(() =>
    this.tone() === 'accent' ? 'overflow-visible' : 'overflow-visible',
  );
}
