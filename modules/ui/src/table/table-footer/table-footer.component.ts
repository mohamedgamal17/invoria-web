import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Footer area (`iv-table-footer`) rendered beneath `<iv-table>` (e.g. `<iv-paginator>` or summary).
 */
@Component({
  selector: 'iv-table-footer',
  standalone: true,
  templateUrl: './table-footer.component.html',
  styleUrl: './table-footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'iv-table-shell__footer' },
})
export class IvTableFooterComponent extends IvBaseComponent {}
