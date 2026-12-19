import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../../common';

/**
 * Composable selected display slot (`iv-autocomplete-selected`) inside `<iv-autocomplete>`.
 */
@Component({
  selector: 'iv-autocomplete-selected',
  standalone: true,
  templateUrl: './autocomplete-selected.component.html',
  styleUrl: './autocomplete-selected.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-autocomplete__selected-slot',
  },
})
export class IvAutocompleteSelectedComponent extends IvBaseComponent {}
