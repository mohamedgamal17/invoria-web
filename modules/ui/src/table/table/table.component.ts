import { ChangeDetectionStrategy, Component, computed, input, ViewEncapsulation } from '@angular/core';
import { IvBaseComponent } from '../../common';
import type { IvTableDensity } from '../table.types';

/**
 * Composable data table container (`iv-table`).
 * Compose with `<iv-table-caption>`, `<iv-table-header>`, `<iv-table-body>`,
 * `<iv-table-row>`, `<iv-table-head>`, `<iv-table-cell>`, `<iv-table-empty>`,
 * and `<iv-table-footer>` (for example, wrapping `<iv-paginator>`).
 */
@Component({
  selector: 'iv-table',
  standalone: true,
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class IvTableComponent extends IvBaseComponent {
  density = input<IvTableDensity>('default');
  striped = input<boolean>(false);
  hoverable = input<boolean>(true);
  bordered = input<boolean>(true);
  stickyHeader = input<boolean>(false);
  loading = input<boolean>(false);

  protected readonly tableClasses = computed(() => {
    const classes = ['iv-table', `iv-table--density-${this.density()}`];
    if (this.striped()) {
      classes.push('iv-table--striped');
    }
    if (this.hoverable()) {
      classes.push('iv-table--hoverable');
    }
    if (this.stickyHeader()) {
      classes.push('iv-table--sticky-header');
    }
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });
}
