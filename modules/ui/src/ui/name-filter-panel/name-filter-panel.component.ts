import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { LucideAngularModule, Search, SlidersHorizontal, X } from 'lucide-angular';
import { createDebouncedInput } from '@invoria/utils';
import { IvButtonComponent } from '../../button';
import { IvLabelComponent, IvTextInputComponent } from '../../forms';
import { SurfaceCardComponent } from '../surface-card/surface-card.component';

export type NameListFilters = {
  name: string;
};

/**
 * Name-only filter panel shared by the customers, suppliers and products lists.
 * The draft value is debounced before being emitted; clearing is delegated to
 * the parent so URL ownership stays with the page.
 *
 * @deprecated Composite UI components in `src/ui/` are deprecated and will be
 * removed in a future release. Prefer `<iv-card>`, `<iv-label>`, and `<iv-text-input>` directly.
 */
@Component({
  selector: 'app-name-filter-panel',
  standalone: true,
  imports: [
    LucideAngularModule,
    IvButtonComponent,
    IvLabelComponent,
    IvTextInputComponent,
    SurfaceCardComponent,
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

  onNameInput(value: string): void {
    this.debouncedName.set(value);
  }

  onClear(): void {
    this.clearFilters.emit();
  }
}
