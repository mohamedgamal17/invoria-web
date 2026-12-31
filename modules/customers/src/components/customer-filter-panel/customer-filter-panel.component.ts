import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { LucideAngularModule, Search, SlidersHorizontal, X } from 'lucide-angular';
import { createDebouncedInput } from '@invoria/utils';
import {
  IV_BUTTON_COMPONENTS,
  IV_INPUT_COMPONENTS,
  IV_LABEL_COMPONENTS,
  IV_TABLE_FILTER_COMPONENTS,
  IvTextInputComponent,
} from '@invoria/ui';

export interface CustomerListFilters {
  name: string;
}

@Component({
  selector: 'app-customer-filter-panel',
  standalone: true,
  imports: [
    LucideAngularModule,
    IV_BUTTON_COMPONENTS,
    IV_INPUT_COMPONENTS,
    IV_LABEL_COMPONENTS,
    IV_TABLE_FILTER_COMPONENTS,
    IvTextInputComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './customer-filter-panel.component.html',
})
export class CustomerFilterPanelComponent {
  readonly name = input<string>('');
  readonly loading = input<boolean>(false);
  readonly label = input<string>('Customer name');
  readonly inputId = input<string>('customers-filter-name');

  readonly filtersChange = output<CustomerListFilters>();
  readonly clearFilters = output<void>();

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
