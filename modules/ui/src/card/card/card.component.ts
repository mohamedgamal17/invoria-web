import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { IvBaseComponent } from '../../common';
import type { IvCardPadding, IvCardSize, IvCardVariant } from '../card.types';

/**
 * Custom Invoria card primitive (`iv-card`).
 * Supports `variant`, `size`, and `padding` inputs, optional `[ivCardHeader]` /
 * `[ivCardFooter]` projection slots, and token-driven styling.
 */
@Component({
  selector: 'iv-card',
  standalone: true,
  templateUrl: './card.component.html',
  styleUrl: './card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvCardComponent extends IvBaseComponent {
  variant = input<IvCardVariant>('default');
  size = input<IvCardSize>('md');
  padding = input<IvCardPadding>('md');

  protected readonly cardClasses = computed(() => {
    const classes = [
      'iv-card',
      `iv-card--variant-${this.variant()}`,
      `iv-card--size-${this.size()}`,
      `iv-card--padding-${this.padding()}`,
    ];

    const extraClass = this.styleClass().trim();
    if (extraClass) {
      classes.push(extraClass);
    }

    return classes.join(' ');
  });
}
