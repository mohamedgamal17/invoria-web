import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  output,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  IV_ALERT_COMPONENTS,
  IV_BUTTON_COMPONENTS,
  IV_DIVIDER_COMPONENTS,
  IV_LABEL_COMPONENTS,
  IvInputPrefixComponent,
  IvInputSuffixComponent,
  IvNumberInputComponent,
} from '@invoria/ui';
import { DEFAULT_CURRENCY_CODE } from '@invoria/utils';
import { Check, LucideAngularModule, Save, X } from 'lucide-angular';
import type { Batch, BatchFormSavePayload } from '../../models/batch.entity';

@Component({
  selector: 'app-batch-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    LucideAngularModule,
    ...IV_ALERT_COMPONENTS,
    ...IV_BUTTON_COMPONENTS,
    ...IV_DIVIDER_COMPONENTS,
    ...IV_LABEL_COMPONENTS,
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

  constructor() {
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
      const priceControl = this.batchForm.controls.purchasePrice;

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
        priceControl.enable({ emitEvent: false });
      } else {
        quantityControl.setValidators([Validators.required, Validators.min(1)]);
        quantityControl.updateValueAndValidity({ emitEvent: false });

        priceControl.enable({ emitEvent: false });
        this.batchForm.patchValue({ quantity: 1, purchasePrice: 1 }, { emitEvent: false });
      }

      this.batchForm.markAsPristine();
      this.batchForm.markAsUntouched();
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
