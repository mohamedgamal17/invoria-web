import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../../common';

/**
 * Composable empty state slot (`iv-autocomplete-empty`) inside `<iv-autocomplete>`.
 */
@Component({
  selector: 'iv-autocomplete-empty',
  standalone: true,
  templateUrl: './autocomplete-empty.component.html',
  styleUrl: './autocomplete-empty.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-autocomplete-panel__empty-slot',
  },
})
export class IvAutocompleteEmptyComponent extends IvBaseComponent {}
