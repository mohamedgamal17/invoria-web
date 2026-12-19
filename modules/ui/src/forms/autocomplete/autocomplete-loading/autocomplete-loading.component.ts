import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IvBaseComponent } from '../../../common';

/**
 * Composable loading state slot (`iv-autocomplete-loading`) inside `<iv-autocomplete>`.
 */
@Component({
  selector: 'iv-autocomplete-loading',
  standalone: true,
  templateUrl: './autocomplete-loading.component.html',
  styleUrl: './autocomplete-loading.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-autocomplete-panel__loading-slot',
  },
})
export class IvAutocompleteLoadingComponent extends IvBaseComponent {}
