import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable summary slot (`iv-paginator-summary`) inside `<iv-paginator>`.
 */
@Component({
  selector: 'iv-paginator-summary',
  standalone: true,
  templateUrl: './paginator-summary.component.html',
  styleUrl: './paginator-summary.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-paginator__summary-slot',
  },
})
export class IvPaginatorSummaryComponent extends IvBaseComponent {}
