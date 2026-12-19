import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../../common';

/**
 * Composable description slot (`iv-radio-option-description`) inside `<iv-radio-option>`.
 */
@Component({
  selector: 'iv-radio-option-description',
  standalone: true,
  templateUrl: './radio-option-description.component.html',
  styleUrl: './radio-option-description.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-radio-option__description',
  },
})
export class IvRadioOptionDescriptionComponent extends IvBaseComponent {}
