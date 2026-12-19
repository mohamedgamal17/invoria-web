import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../../common';

/**
 * Composable custom selected value slot (`iv-select-value`) inside `<iv-select>`.
 */
@Component({
  selector: 'iv-select-value',
  standalone: true,
  templateUrl: './select-value.component.html',
  styleUrl: './select-value.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-select__single-value',
  },
})
export class IvSelectValueComponent extends IvBaseComponent {}
