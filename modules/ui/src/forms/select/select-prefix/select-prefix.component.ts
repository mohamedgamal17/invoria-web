import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../../common';

/**
 * Composable leading adornment slot (`iv-select-prefix`) inside `<iv-select>`.
 */
@Component({
  selector: 'iv-select-prefix',
  standalone: true,
  templateUrl: './select-prefix.component.html',
  styleUrl: './select-prefix.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-select__icon',
  },
})
export class IvSelectPrefixComponent extends IvBaseComponent {}
