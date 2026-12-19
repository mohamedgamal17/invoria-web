import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../../common';

/**
 * Composable trailing adornment slot (`iv-input-suffix`) inside inputs and autocomplete.
 */
@Component({
  selector: 'iv-input-suffix',
  standalone: true,
  templateUrl: './input-suffix.component.html',
  styleUrl: './input-suffix.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-input__suffix',
  },
})
export class IvInputSuffixComponent extends IvBaseComponent {}
