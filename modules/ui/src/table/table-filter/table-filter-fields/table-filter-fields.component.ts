import { ChangeDetectionStrategy, Component } from '@angular/core';

/**
 * Responsive grid of filter controls (`iv-table-filter-fields`) inside `<iv-table-filter>`.
 */
@Component({
  selector: 'iv-table-filter-fields',
  standalone: true,
  templateUrl: './table-filter-fields.component.html',
  styleUrl: './table-filter-fields.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvTableFilterFieldsComponent {}
