import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Empty-state slot (`iv-table-empty`) displayed inside `<iv-table>`.
 */
@Component({
  selector: 'iv-table-empty',
  standalone: true,
  templateUrl: './table-empty.component.html',
  styleUrl: './table-empty.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'iv-table__empty' },
})
export class IvTableEmptyComponent extends IvBaseComponent {}
