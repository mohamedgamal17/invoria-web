import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  model,
  ViewEncapsulation,
} from '@angular/core';
import { ChevronDown, LucideAngularModule, SlidersHorizontal } from 'lucide-angular';
import { IvBaseComponent } from '../../../common';
import type { IvTableFilterVariant } from '../../table.types';

let nextTableFilterId = 0;

/**
 * Composable, responsive filter panel (`iv-table-filter`) designed to live inside `<iv-table>`.
 * Defaults to `embedded` mode (flush inside `.iv-table-shell`); use `variant="surface"`
 * when rendering standalone above a responsive mobile card list or non-table view.
 * Compose with `<iv-table-filter-header>`, `<iv-table-filter-fields>`, and
 * `<iv-table-filter-actions>`.
 */
@Component({
  selector: 'iv-table-filter',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './table-filter.component.html',
  styleUrl: './table-filter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class IvTableFilterComponent extends IvBaseComponent {
  variant = input<IvTableFilterVariant>('embedded');
  activeCount = input<number>(0);
  collapsible = input<boolean>(false);
  loading = input<boolean>(false);
  toggleLabel = input<string>('Filters');

  expanded = model<boolean>(true);

  protected readonly filterIcon = SlidersHorizontal;
  protected readonly chevronIcon = ChevronDown;
  protected readonly panelId = `iv-table-filter-panel-${++nextTableFilterId}`;

  protected readonly hasActiveFilters = computed(() => this.activeCount() > 0);
  protected readonly activeCountLabel = computed(() => {
    const count = this.activeCount();
    return count === 1 ? '1 active' : `${count} active`;
  });

  protected readonly containerClasses = computed(() => {
    const classes = ['iv-table-filter', `iv-table-filter--${this.variant()}`];
    if (this.collapsible()) {
      classes.push('iv-table-filter--collapsible');
    }
    if (this.expanded()) {
      classes.push('iv-table-filter--expanded');
    }
    if (this.hasActiveFilters()) {
      classes.push('iv-table-filter--active');
    }
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });

  toggleExpanded(): void {
    if (!this.collapsible()) {
      return;
    }
    this.expanded.update((current) => !current);
  }
}
