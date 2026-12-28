import { ChangeDetectionStrategy, Component, computed, input, model, output, signal } from '@angular/core';
import { Check, List, LucideAngularModule, Plus, Trash2 } from 'lucide-angular';

import {
  IV_ALERT_COMPONENTS,
  IV_BUTTON_COMPONENTS,
  IV_DIALOG_COMPONENTS,
  IV_INPUT_COMPONENTS,
  IV_LABEL_COMPONENTS,
  IV_LISTBOX_COMPONENTS,
  IV_SELECT_COMPONENTS,
  IV_TABLE_COMPONENTS,
  type IvSelectOption,
} from '@invoria/ui';
import type { AddReturnItemsRequest } from '@invoria/sales/orders/models/add-return-items.request';
import {
  addAllOrderLinesToReturnDraft,
  clampReturnQuantity,
  hasDuplicateProductNamesInDraft,
  isReturnDraftValid,
  mapReturnItemsToDraft,
  mergeReturnDraftLine,
  normalizeReturnDraftForSubmit,
  orderLineSelectOptions,
  type ReturnDraftLine,
  type ReturnOrderLineOption,
} from '@invoria/sales/orders/models/order-return-items';
import type { OrderItem, OrderReturnItem } from '@invoria/sales/orders/models/order.entity';

@Component({
  selector: 'app-order-return-items-dialog',
  standalone: true,
  imports: [
    LucideAngularModule,
    IV_ALERT_COMPONENTS,
    IV_BUTTON_COMPONENTS,
    IV_DIALOG_COMPONENTS,
    IV_INPUT_COMPONENTS,
    IV_LABEL_COMPONENTS,
    IV_LISTBOX_COMPONENTS,
    IV_SELECT_COMPONENTS,
    IV_TABLE_COMPONENTS,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './order-return-items-dialog.component.html',
})
export class OrderReturnItemsDialogComponent {
  readonly visible = model(false);
  readonly orderItems = input<OrderItem[]>([]);
  readonly existingReturnItems = input<OrderReturnItem[]>([]);
  readonly saving = input(false);

  readonly submitRequest = output<AddReturnItemsRequest>();
  readonly cancel = output<void>();

  protected readonly checkIcon = Check;
  protected readonly plusIcon = Plus;
  protected readonly listIcon = List;
  protected readonly trashIcon = Trash2;

  readonly draftLines = signal<ReturnDraftLine[]>([]);
  readonly selectedLine = signal<ReturnOrderLineOption | null>(null);
  readonly lineQuantity = signal(1);
  readonly formError = signal<string | null>(null);

  readonly lineOptions = computed(() => orderLineSelectOptions(this.orderItems()));

  readonly selectOptions = computed<IvSelectOption<ReturnOrderLineOption>[]>(() =>
    this.lineOptions().map((option) => ({
      label: option.productName,
      value: option,
      description: `Ordered: ${option.maxQuantity}`,
    })),
  );

  readonly selectedLineMax = computed(() => this.selectedLine()?.maxQuantity ?? 1);

  readonly canSubmit = computed(() => isReturnDraftValid(this.draftLines()));

  readonly hasOrderLines = computed(() => this.orderItems().length > 0);

  readonly isEditMode = computed(() => this.existingReturnItems().length > 0);

  readonly dialogHeader = computed(() =>
    this.isEditMode() ? 'Edit return items' : 'Return order items',
  );

  readonly helperText = computed(() =>
    this.isEditMode()
      ? 'Update quantities returned against shipped line items. The full return list is replaced when you save.'
      : 'Record quantities being returned against shipped line items. Each line is tracked separately when the same product appears more than once.',
  );

  readonly submitLabel = computed(() => (this.isEditMode() ? 'Save changes' : 'Submit returns'));

  compareLineOptions = (left: ReturnOrderLineOption, right: ReturnOrderLineOption): boolean =>
    left?.orderItemId === right?.orderItemId;

  showDraftLineHint(row: ReturnDraftLine): boolean {
    if (!hasDuplicateProductNamesInDraft(this.draftLines())) {
      return false;
    }
    return (
      this.draftLines().filter((draftLine) => draftLine.productName === row.productName).length > 1
    );
  }

  onDialogShow(): void {
    const existing = this.existingReturnItems();
    if (existing.length > 0) {
      this.draftLines.set(mapReturnItemsToDraft(existing));
      this.selectedLine.set(null);
      this.lineQuantity.set(1);
      this.formError.set(null);
      return;
    }
    this.resetForm();
  }

  onHide(): void {
    this.resetForm();
    this.visible.set(false);
  }

  onCancel(): void {
    this.visible.set(false);
    this.cancel.emit();
  }

  onLineChange(option: ReturnOrderLineOption | readonly ReturnOrderLineOption[] | null): void {
    const singleOption = Array.isArray(option) ? null : (option as ReturnOrderLineOption | null);
    this.selectedLine.set(singleOption);
    this.lineQuantity.set(1);
    this.formError.set(null);
  }

  applyMaxQuantity(): void {
    this.lineQuantity.set(this.selectedLineMax());
  }

  addLine(): void {
    const option = this.selectedLine();
    if (!option) {
      this.formError.set('Select an order line to return.');
      return;
    }

    const quantity = clampReturnQuantity(this.lineQuantity(), option.maxQuantity);
    this.draftLines.update((draft) =>
      mergeReturnDraftLine(draft, {
        orderItemId: option.orderItemId,
        productName: option.productName,
        quantity,
        maxQuantity: option.maxQuantity,
      }),
    );
    this.formError.set(null);
    this.selectedLine.set(null);
    this.lineQuantity.set(1);
  }

  addAllLines(): void {
    this.draftLines.update((draft) => addAllOrderLinesToReturnDraft(draft, this.orderItems()));
    this.formError.set(null);
  }

  removeLine(orderItemId: string): void {
    this.draftLines.update((draft) =>
      draft.filter((draftLine) => draftLine.orderItemId !== orderItemId),
    );
  }

  updateDraftQuantity(orderItemId: string, quantity: number | null): void {
    if (quantity === null || quantity === undefined) {
      return;
    }
    this.draftLines.update((draft) =>
      draft.map((row) =>
        row.orderItemId === orderItemId
          ? { ...row, quantity: clampReturnQuantity(quantity, row.maxQuantity) }
          : row,
      ),
    );
  }

  applyRowMax(orderItemId: string): void {
    this.draftLines.update((draft) =>
      draft.map((row) =>
        row.orderItemId === orderItemId ? { ...row, quantity: row.maxQuantity } : row,
      ),
    );
  }

  onSubmit(): void {
    if (!this.canSubmit()) {
      this.formError.set('Add at least one valid return line before submitting.');
      return;
    }
    this.submitRequest.emit(normalizeReturnDraftForSubmit(this.draftLines()));
  }

  private resetForm(): void {
    this.draftLines.set([]);
    this.selectedLine.set(null);
    this.lineQuantity.set(1);
    this.formError.set(null);
  }
}
