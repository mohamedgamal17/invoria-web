import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Header slot (`iv-table-filter-header`) inside `<iv-table-filter>`.
 */
@Component({
  selector: 'iv-table-filter-header',
  standalone: true,
  templateUrl: './table-filter-header.component.html',
  styleUrl: './table-filter-header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvTableFilterHeaderComponent {}
