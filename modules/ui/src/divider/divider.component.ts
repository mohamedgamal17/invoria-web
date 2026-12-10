import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { IvBaseComponent } from '../common';
import type { IvDividerAlign, IvDividerOrientation, IvDividerVariant } from './divider.types';

/**
 * Separator primitive (`iv-divider`) supporting horizontal/vertical orientations,
 * solid/dashed strokes, and optional inline label text.
 */
@Component({
  selector: 'iv-divider',
  standalone: true,
  templateUrl: './divider.component.html',
  styleUrl: './divider.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.iv-divider-host--vertical]': 'orientation() === "vertical"',
  },
})
export class IvDividerComponent extends IvBaseComponent {
  orientation = input<IvDividerOrientation>('horizontal');
  variant = input<IvDividerVariant>('solid');
  align = input<IvDividerAlign>('center');
  label = input<string>('');

  protected readonly dividerClasses = computed(() => {
    const hasLabel = Boolean(this.label().trim());
    const classes = [
      'iv-divider',
      `iv-divider--${this.orientation()}`,
      `iv-divider--${this.variant()}`,
      `iv-divider--align-${this.align()}`,
      hasLabel ? 'iv-divider--has-label' : 'iv-divider--no-label',
    ];

    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }

    return classes.join(' ');
  });
}
