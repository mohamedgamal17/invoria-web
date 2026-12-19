import { ChangeDetectionStrategy, Component, computed, contentChild, input } from '@angular/core';
import { IvBaseComponent } from '../../common';
import { IvDividerLabelComponent } from '../divider-label';
import type { IvDividerAlign, IvDividerOrientation, IvDividerVariant } from '../divider.types';

/**
 * Composable separator primitive (`iv-divider`) supporting horizontal/vertical orientations,
 * solid/dashed strokes, and optional projected `<iv-divider-label>` or content.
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

  private readonly labelSlot = contentChild(IvDividerLabelComponent);

  protected readonly hasLabel = computed(() => Boolean(this.labelSlot()));

  protected readonly dividerClasses = computed(() => {
    const classes = [
      'iv-divider',
      `iv-divider--${this.orientation()}`,
      `iv-divider--${this.variant()}`,
      `iv-divider--align-${this.align()}`,
      this.hasLabel() ? 'iv-divider--has-label' : 'iv-divider--no-label',
    ];

    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }

    return classes.join(' ');
  });
}
