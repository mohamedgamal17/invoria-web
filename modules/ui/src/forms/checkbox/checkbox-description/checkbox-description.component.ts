import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { IvBaseComponent } from '../../../common';
import { IV_CHECKBOX_CONTEXT } from '../checkbox-context';

/**
 * Composable description slot (`iv-checkbox-description`) inside `<iv-checkbox>`.
 */
@Component({
  selector: 'iv-checkbox-description',
  standalone: true,
  templateUrl: './checkbox-description.component.html',
  styleUrl: './checkbox-description.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-checkbox__description',
    '[attr.id]': 'checkboxContext?.descriptionId() || domId() || null',
  },
})
export class IvCheckboxDescriptionComponent extends IvBaseComponent {
  protected readonly checkboxContext = inject(IV_CHECKBOX_CONTEXT, { optional: true });
}
