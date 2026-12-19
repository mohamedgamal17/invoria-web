import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { IvBaseComponent } from '../../../common';
import { IV_CHECKBOX_CONTEXT } from '../checkbox-context';

/**
 * Composable label slot (`iv-checkbox-label`) inside `<iv-checkbox>`.
 */
@Component({
  selector: 'iv-checkbox-label',
  standalone: true,
  templateUrl: './checkbox-label.component.html',
  styleUrl: './checkbox-label.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-checkbox__label',
  },
})
export class IvCheckboxLabelComponent extends IvBaseComponent {
  protected readonly checkboxContext = inject(IV_CHECKBOX_CONTEXT, { optional: true });
}
