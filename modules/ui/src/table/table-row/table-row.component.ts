import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Table row (`iv-table-row`) inside `<iv-table-header>` or `<iv-table-body>`.
 */
@Component({
  selector: 'iv-table-row',
  standalone: true,
  templateUrl: './table-row.component.html',
  styleUrl: './table-row.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'row',
    '[class]': 'hostClasses()',
    '[attr.aria-selected]': 'selected() ? "true" : null',
  },
})
export class IvTableRowComponent extends IvBaseComponent {
  selected = input<boolean>(false);
  clickable = input<boolean>(false);

  protected readonly hostClasses = computed(() => {
    const classes = ['iv-table__row'];
    if (this.selected()) {
      classes.push('iv-table__row--selected');
    }
    if (this.clickable()) {
      classes.push('iv-table__row--clickable');
    }
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });
}
