import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AlertCircle, CheckCircle2, LucideAngularModule } from 'lucide-angular';
import { DEFAULT_CURRENCY_CODE } from '@invoria/utils';
import { IvButtonComponent } from '../../button';
import { IvCardComponent } from '../../card';
import { IvDialogComponent } from '../../dialog';
import { IvLabelComponent, IvNumberInputComponent } from '../../forms';

/**
 * Settlement dialog shared by payables and receivables built on `<iv-dialog>`,
 * `<iv-card>`, `<iv-label>`, `<iv-number-input>`, and `<iv-button>`.
 * Validates an amount against the outstanding balance and emits it only when valid.
 *
 * @deprecated Composite UI components in `src/ui/` are deprecated and will be
 * removed in a future release.
 */
@Component({
  selector: 'app-settle-modal',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    LucideAngularModule,
    IvDialogComponent,
    IvCardComponent,
    IvLabelComponent,
    IvNumberInputComponent,
    IvButtonComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './settle-modal.component.html',
})
export class SettleModalComponent {
  visible = model<boolean>(false);
  outstandingAmount = input<number>(0);
  currencyCode = input<string>(DEFAULT_CURRENCY_CODE);
  settling = input<boolean>(false);

  settle = output<number>();
  cancel = output<void>();

  protected readonly alertIcon = AlertCircle;
  protected readonly checkIcon = CheckCircle2;

  private readonly formBuilder = inject(FormBuilder);

  readonly form = this.formBuilder.group({
    amount: this.formBuilder.control<number | null>(0, [Validators.required, Validators.min(0.01)]),
  });

  readonly maxAmount = computed(() => this.outstandingAmount());

  constructor() {
    effect(() => {
      const visible = this.visible();
      if (visible) {
        this.form.reset({ amount: 0 });
      }
    });

    effect(() => {
      if (this.settling()) {
        this.form.disable({ emitEvent: false });
      } else {
        this.form.enable({ emitEvent: false });
      }
    });
  }

  exceedsOutstanding(): boolean {
    const amount = this.form.controls.amount.value;
    return amount !== null && amount > this.maxAmount();
  }

  amountValidState(): boolean | null {
    const control = this.form.controls.amount;
    if (!control.touched) {
      return null;
    }
    return control.valid && !this.exceedsOutstanding();
  }

  fillOutstanding(): void {
    const max = this.maxAmount();
    if (max > 0) {
      this.form.controls.amount.setValue(max);
      this.form.controls.amount.markAsDirty();
      this.form.controls.amount.markAsTouched();
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }

  submit(): void {
    this.form.markAllAsTouched();
    const amount = this.form.controls.amount.value;
    if (this.form.invalid || amount === null || this.exceedsOutstanding()) {
      return;
    }
    this.settle.emit(amount);
  }
}
