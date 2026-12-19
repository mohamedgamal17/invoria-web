import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Header row group (`iv-table-header`) inside `<iv-table>`.
 */
@Component({
  selector: 'iv-table-header',
  standalone: true,
  templateUrl: './table-header.component.html',
  styleUrl: './table-header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-table__header',
    role: 'rowgroup',
  },
})
export class IvTableHeaderComponent extends IvBaseComponent {}
