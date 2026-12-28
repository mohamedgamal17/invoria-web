import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  IV_BUTTON_COMPONENTS,
  IV_DIVIDER_COMPONENTS,
  IV_LABEL_COMPONENTS,
  IvInputErrorComponent,
  IvInputPrefixComponent,
  IvInputSuffixComponent,
  IvNumberInputComponent,
} from '@invoria/ui';
import { DEFAULT_CURRENCY_CODE, formatCurrency } from '@invoria/utils';
import { Check, LucideAngularModule, Save, X } from 'lucide-angular';
import type { Batch, BatchFormSavePayload } from '../../models/batch.entity';

@Component({
  selector: 'app-batch-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    LucideAngularModule,
    ...IV_BUTTON_COMPONENTS,
    ...IV_DIVIDER_COMPONENTS,
    ...IV_LABEL_COMPONENTS,
    IvInputErrorComponent,
    IvInputPrefixComponent,
    IvInputSuffixComponent,
    IvNumberInputComponent,
  ],
  templateUrl: './batch-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BatchFormComponent {
  private readonly formBuilder = inject(FormBuilder);

  batch = input<Batch | null>(null);
  loading = input<boolean>(false);
  currencyCode = input<string>(DEFAULT_CURRENCY_CODE);

  save = output<BatchFormSavePayload>();
  cancel = output<void>();

  readonly isEditMode = computed(() => this.batch() !== null);
  readonly submitLabel = computed(() => (this.isEditMode() ? 'Save Changes' : 'Create Batch'));
  readonly submitIcon = computed(() => (this.isEditMode() ? Save : Check));
  readonly minQuantity = computed(() => (this.isEditMode() ? 0 : 1));
  readonly cancelIcon = X;

  readonly batchForm = this.formBuilder.group({
    quantity: [1, [Validators.required, Validators.min(1)]],
    purchasePrice: [1, [Validators.required, Validators.min(0.01)]],
  });

  private readonly formValue = signal<{ quantity: number; purchasePrice: number }>({
    quantity: 1,
    purchasePrice: 1,
  });

  readonly estimatedTotalCost = computed(() => {
    const value = this.formValue();
    const quantity = Number(value.quantity ?? 0);
    const purchasePrice = Number(value.purchasePrice ?? 0);
    if (!Number.isFinite(quantity) || !Number.isFinite(purchasePrice)) {
      return 0;
    }
    return Math.max(quantity, 0) * Math.max(purchasePrice, 0);
  });

  readonly formattedEstimatedTotal = computed(() =>
    formatCurrency(this.estimatedTotalCost(), this.currencyCode()),
  );

  constructor() {
    this.batchForm.valueChanges.pipe(takeUntilDestroyed()).subscribe(() => {
      this.syncFormValueSignal();
    });

    effect(() => {
      if (this.loading()) {
        this.batchForm.disable({ emitEvent: false });
      } else {
        this.batchForm.enable({ emitEvent: false });
      }
    });

    effect(() => {
      const currentBatch = this.batch();
      const quantityControl = this.batchForm.controls.quantity;

      if (currentBatch) {
        quantityControl.setValidators([Validators.required, Validators.min(0)]);
        quantityControl.updateValueAndValidity({ emitEvent: false });

        this.batchForm.patchValue(
          {
            quantity: currentBatch.quantity ?? 0,
            purchasePrice: currentBatch.purchasePrice ?? 1,
          },
          { emitEvent: false },
        );
      } else {
        quantityControl.setValidators([Validators.required, Validators.min(1)]);
        quantityControl.updateValueAndValidity({ emitEvent: false });

        this.batchForm.patchValue({ quantity: 1, purchasePrice: 1 }, { emitEvent: false });
      }

      if (this.loading()) {
        this.batchForm.disable({ emitEvent: false });
      }

      this.syncFormValueSignal();
      this.batchForm.markAsPristine();
      this.batchForm.markAsUntouched();
    });
  }

  private syncFormValueSignal(): void {
    const rawValue = this.batchForm.getRawValue();
    this.formValue.set({
      quantity: rawValue.quantity ?? 0,
      purchasePrice: rawValue.purchasePrice ?? 0,
    });
  }

  submit(): void {
    if (this.batchForm.invalid) {
      this.batchForm.markAllAsTouched();
      return;
    }

    const fallbackQuantity = this.isEditMode() ? 0 : 1;
    this.save.emit({
      quantity: this.batchForm.controls.quantity.value ?? fallbackQuantity,
      purchasePrice: this.batchForm.controls.purchasePrice.value ?? 1,
    });
  }
}
