import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Body row group (`iv-table-body`) inside `<iv-table>`.
 */
@Component({
  selector: 'iv-table-body',
  standalone: true,
  templateUrl: './table-body.component.html',
  styleUrl: './table-body.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-table__body',
    role: 'rowgroup',
  },
})
export class IvTableBodyComponent extends IvBaseComponent {}
