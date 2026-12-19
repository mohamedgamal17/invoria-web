import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { IvBaseComponent } from '../../common';
import type { IvTableAlign } from '../table.types';

/**
 * Data cell (`iv-table-cell`) inside `<iv-table-row>`.
 */
@Component({
  selector: 'iv-table-cell',
  standalone: true,
  templateUrl: './table-cell.component.html',
  styleUrl: './table-cell.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'cell',
    '[class]': 'hostClasses()',
  },
})
export class IvTableCellComponent extends IvBaseComponent {
  align = input<IvTableAlign>('left');

  protected readonly hostClasses = computed(() => {
    const classes = ['iv-table__cell', `iv-table__cell--${this.align()}`];
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });
}
