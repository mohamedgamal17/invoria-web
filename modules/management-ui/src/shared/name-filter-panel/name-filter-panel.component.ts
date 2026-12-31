import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { LucideAngularModule, Search, SlidersHorizontal, X } from 'lucide-angular';
import {
  IV_BUTTON_COMPONENTS,
  IV_INPUT_COMPONENTS,
  IV_LABEL_COMPONENTS,
  IV_TABLE_FILTER_COMPONENTS,
} from '@invoria/ui';
import { createDebouncedInput } from '@invoria/utils';

export type NameListFilters = {
  name: string;
};

/**
 * Name-only filter panel shared by the products and suppliers lists.
 * The draft value is debounced before being emitted; clearing is delegated to
 * the parent so URL ownership stays with the page.
 */
@Component({
  selector: 'app-name-filter-panel',
  standalone: true,
  imports: [
    LucideAngularModule,
    IV_BUTTON_COMPONENTS,
    IV_INPUT_COMPONENTS,
    IV_LABEL_COMPONENTS,
    IV_TABLE_FILTER_COMPONENTS,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './name-filter-panel.component.html',
})
export class NameFilterPanelComponent {
  name = input<string>('');
  loading = input(false);
  label = input('Name');
  inputId = input('name-filter');

  filtersChange = output<NameListFilters>();
  clearFilters = output<void>();

  protected readonly filterIcon = SlidersHorizontal;
  protected readonly searchIcon = Search;
  protected readonly clearIcon = X;

  private readonly debouncedName = createDebouncedInput(this.name, (nameValue: string) =>
    this.filtersChange.emit({ name: nameValue }),
  );

  readonly localName = this.debouncedName.value;
  readonly activeCount = computed(() => (this.localName().trim() ? 1 : 0));

  onNameInput(value: string): void {
    this.debouncedName.set(value);
  }

  onClear(): void {
    this.clearFilters.emit();
  }
}
