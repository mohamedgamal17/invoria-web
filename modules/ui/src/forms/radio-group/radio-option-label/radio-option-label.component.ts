import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../../common';

/**
 * Composable label slot (`iv-radio-option-label`) inside `<iv-radio-option>`.
 */
@Component({
  selector: 'iv-radio-option-label',
  standalone: true,
  templateUrl: './radio-option-label.component.html',
  styleUrl: './radio-option-label.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-radio-option__label',
  },
})
export class IvRadioOptionLabelComponent extends IvBaseComponent {}
