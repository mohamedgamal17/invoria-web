import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../../common';

/**
 * Composable dropdown icon slot (`iv-select-dropdown-icon`) inside `<iv-select>`.
 */
@Component({
  selector: 'iv-select-dropdown-icon',
  standalone: true,
  templateUrl: './select-dropdown-icon.component.html',
  styleUrl: './select-dropdown-icon.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-select__chevron-slot',
  },
})
export class IvSelectDropdownIconComponent extends IvBaseComponent {}
