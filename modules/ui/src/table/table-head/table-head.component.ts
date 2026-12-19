import { ChangeDetectionStrategy, Component, computed, input, model, output } from '@angular/core';
import { ArrowDown, ArrowUp, ArrowUpDown, LucideAngularModule } from 'lucide-angular';
import { IvBaseComponent } from '../../common';
import type { IvTableAlign, IvTableSortOrder } from '../table.types';

/**
 * Header column cell (`iv-table-head`) inside `<iv-table-header>`.
 * Supports `sortable`, two-way `sortDirection`, and `align`.
 */
@Component({
  selector: 'iv-table-head',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './table-head.component.html',
  styleUrl: './table-head.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'columnheader',
    '[class]': 'hostClasses()',
    '[attr.aria-sort]': 'ariaSort()',
  },
})
export class IvTableHeadComponent extends IvBaseComponent {
  align = input<IvTableAlign>('left');
  sortable = input<boolean>(false);
  sortDirection = model<IvTableSortOrder | null>(null);

  sorted = output<IvTableSortOrder | null>();

  protected readonly sortIcon = computed(() => {
    const direction = this.sortDirection();
    if (direction === 'asc') {
      return ArrowUp;
    }
    if (direction === 'desc') {
      return ArrowDown;
    }
    return ArrowUpDown;
  });

  protected readonly ariaSort = computed(() => {
    if (!this.sortable()) {
      return null;
    }
    const direction = this.sortDirection();
    if (direction === 'asc') {
      return 'ascending';
    }
    if (direction === 'desc') {
      return 'descending';
    }
    return 'none';
  });

  protected readonly hostClasses = computed(() => {
    const classes = ['iv-table__head', `iv-table__cell--${this.align()}`];
    if (this.sortable()) {
      classes.push('iv-table__head--sortable');
    }
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });

  protected toggleSort(): void {
    const current = this.sortDirection();
    const next: IvTableSortOrder | null =
      current === null ? 'asc' : current === 'asc' ? 'desc' : null;
    this.sortDirection.set(next);
    this.sorted.emit(next);
  }
}
