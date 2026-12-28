import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  input,
  output,
  signal,
} from '@angular/core';
import {
  IV_BUTTON_COMPONENTS,
  IV_DIALOG_COMPONENTS,
  IV_TAG_COMPONENTS,
  IV_TOOLBAR_COMPONENTS,
} from '@invoria/ui';
import {
  DEFAULT_CURRENCY_CODE,
  DEFAULT_PAGE_SIZE_OPTIONS,
  type LoadStatus,
  type PaginatorPageEvent,
} from '@invoria/utils';
import { LucideAngularModule, Package, Pencil, Plus } from 'lucide-angular';
import type { Batch, BatchFormSavePayload } from '../../models/batch.entity';
import type { SaveBatchEvent } from '../../models/save-batch.event';
import { BatchFormComponent } from '../batch-form/batch-form.component';
import { BatchListComponent } from '../batch-list/batch-list.component';

/**
 * Presentational batches panel: toolbar + list + modal form dialog. All batches
 * state (fetch, paging, create/update mutations) is provided by the host page
 * from its NgRx store — this component performs no API calls.
 */
@Component({
  selector: 'app-product-batches-panel',
  standalone: true,
  imports: [
    LucideAngularModule,
    ...IV_BUTTON_COMPONENTS,
    ...IV_DIALOG_COMPONENTS,
    ...IV_TAG_COMPONENTS,
    ...IV_TOOLBAR_COMPONENTS,
    BatchListComponent,
    BatchFormComponent,
  ],
  templateUrl: './product-batches-panel.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductBatchesPanelComponent {
  /** Current API page of batches (owned and fetched by the host page's store). */
  batches = input<Batch[]>([]);

  /** Batches page request is in flight. */
  loading = input(false);

  /** A create/update batch mutation is in flight (dialog submit spinner). */
  saving = input(false);

  /**
   * Status round marker of the save mutation (`null` while idle): a `loaded`
   * round closes the dialog; an `error` round keeps it open for corrections.
   */
  saveStatus = input<LoadStatus | null>(null);

  totalRecords = input(0);

  /** 0-based row offset for server paging (paginator `first`). */
  first = input(0);

  /** Page length for API and paginator. */
  pageSize = input(25);

  pageSizeOptions = input<number[]>(DEFAULT_PAGE_SIZE_OPTIONS);

  currencyCode = input<string>(DEFAULT_CURRENCY_CODE);

  /** Bubble table/paginator events so the host can dispatch store page-change actions. */
  pageChange = output<PaginatorPageEvent>();

  /** Opened the edit dialog for an existing batch. */
  edit = output<Batch>();

  /** Dialog form submitted (create when `batch` is null, update otherwise). */
  save = output<SaveBatchEvent>();

  showForm = signal<boolean>(false);
  selectedBatch = signal<Batch | null>(null);

  readonly isEditing = computed(() => this.selectedBatch() !== null);
  readonly dialogTitle = computed(() => (this.isEditing() ? 'Update Batch' : 'Add New Batch'));
  readonly dialogDescription = computed(() =>
    this.isEditing()
      ? 'Update stock quantity and unit purchase price.'
      : 'Track a new inventory batch for this product.',
  );
  readonly dialogIcon = computed(() => (this.isEditing() ? Pencil : Plus));
  readonly packageIcon = Package;
  readonly addIcon = Plus;
  readonly totalLabel = computed(() => {
    const count = this.totalRecords();
    return count === 1 ? '1 batch' : `${count} batches`;
  });

  constructor() {
    effect(() => {
      if (this.saveStatus() === 'loaded') {
        this.closeForm();
      }
    });
  }

  emitPageChange(event: PaginatorPageEvent): void {
    this.pageChange.emit(event);
  }

  openAddForm(): void {
    this.selectedBatch.set(null);
    this.showForm.set(true);
  }

  openEditForm(batch: Batch): void {
    this.selectedBatch.set(batch);
    this.showForm.set(true);
    this.edit.emit(batch);
  }

  closeForm(): void {
    this.showForm.set(false);
    this.selectedBatch.set(null);
  }

  onDialogVisibleChange(visible: boolean): void {
    this.showForm.set(visible);
    if (!visible) {
      this.selectedBatch.set(null);
    }
  }

  emitSave(payload: BatchFormSavePayload): void {
    this.save.emit({ batch: this.selectedBatch(), payload });
  }
}
