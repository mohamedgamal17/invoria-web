import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { IvBaseComponent } from '../../common';
import type { IvListItemVariant } from '../list-item/list-item.types';
import type { IvListDirection, IvListGap } from './list.types';

/**
 * Custom Invoria list container (`iv-list`).
 * Arranges projected `iv-list-item` children horizontally or vertically
 * with optional spacing (`gap`), item dividers (`divide`), and shared item `variant`.
 */
@Component({
  selector: 'iv-list',
  standalone: true,
  templateUrl: './list.component.html',
  styleUrl: './list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvListComponent extends IvBaseComponent {
  direction = input<IvListDirection>('vertical');
  gap = input<IvListGap>('sm');
  divide = input<boolean>(false);
  variant = input<IvListItemVariant | null>(null);

  protected readonly listClasses = computed(() => {
    const classes = ['iv-list', `iv-list--${this.direction()}`, `iv-list--gap-${this.gap()}`];

    if (this.divide()) {
      classes.push('iv-list--divide');
    }

    const extraClass = this.styleClass().trim();
    if (extraClass) {
      classes.push(extraClass);
    }

    return classes.join(' ');
  });
}
