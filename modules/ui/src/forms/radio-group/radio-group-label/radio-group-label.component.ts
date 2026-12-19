import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../../common';

/**
 * Composable label slot (`iv-radio-group-label`) inside `<iv-radio-group>`.
 */
@Component({
  selector: 'iv-radio-group-label',
  standalone: true,
  templateUrl: './radio-group-label.component.html',
  styleUrl: './radio-group-label.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-radio-group__label',
  },
})
export class IvRadioGroupLabelComponent extends IvBaseComponent {}
