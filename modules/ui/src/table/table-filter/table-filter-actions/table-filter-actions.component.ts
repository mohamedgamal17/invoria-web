import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Actions slot (`iv-table-filter-actions`) inside `<iv-table-filter>`.
 */
@Component({
  selector: 'iv-table-filter-actions',
  standalone: true,
  templateUrl: './table-filter-actions.component.html',
  styleUrl: './table-filter-actions.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvTableFilterActionsComponent {}
