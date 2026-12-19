import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../../common';

/**
 * Composable empty state slot (`iv-select-empty`) inside `<iv-select>`.
 */
@Component({
  selector: 'iv-select-empty',
  standalone: true,
  templateUrl: './select-empty.component.html',
  styleUrl: './select-empty.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-select-panel__empty',
  },
})
export class IvSelectEmptyComponent extends IvBaseComponent {}
