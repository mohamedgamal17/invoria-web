import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../../common';

/**
 * Composable placeholder slot (`iv-select-placeholder`) inside `<iv-select>`.
 */
@Component({
  selector: 'iv-select-placeholder',
  standalone: true,
  templateUrl: './select-placeholder.component.html',
  styleUrl: './select-placeholder.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-select__placeholder',
  },
})
export class IvSelectPlaceholderComponent extends IvBaseComponent {}
