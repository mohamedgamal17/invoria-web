import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../../common';

/**
 * Composable leading adornment slot (`iv-input-prefix`) inside inputs and autocomplete.
 */
@Component({
  selector: 'iv-input-prefix',
  standalone: true,
  templateUrl: './input-prefix.component.html',
  styleUrl: './input-prefix.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-input__prefix',
  },
})
export class IvInputPrefixComponent extends IvBaseComponent {}
