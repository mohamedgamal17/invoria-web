import { DecimalPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  OnChanges,
  OnInit,
  SimpleChanges,
  computed,
  effect,
  inject,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import {
  FormBuilder,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import { Check, LucideAngularModule } from 'lucide-angular';

import {
  IV_ALERT_COMPONENTS,
  IV_BUTTON_COMPONENTS,
  IV_DIALOG_COMPONENTS,
  IV_INPUT_COMPONENTS,
  IvInputErrorComponent,
  IV_LABEL_COMPONENTS,
  IV_LISTBOX_COMPONENTS,
  IV_SELECT_COMPONENTS,
  type IvSelectOption,
} from '@invoria/ui';
import { boundedAmountValidator, DEFAULT_CURRENCY_CODE, MONEY_EPS } from '@invoria/utils';
import {
  OrderPaymentMethod,
  PaymentType,
  paymentMethodLabel,
} from '@invoria/sales/orders/models/order-payment.enums';
import type {
  RecordOrderPaymentForm,
  RecordOrderPaymentRequest,
} from '@invoria/sales/orders/models/record-order-payment.request';
import type { UiOrder } from '@invoria/sales/orders/models/order-ui.model';

@Component({
  selector: 'app-record-payment-dialog',
  standalone: true,
  imports: [
    DecimalPipe,
    ReactiveFormsModule,
    LucideAngularModule,
    IV_ALERT_COMPONENTS,
    IV_BUTTON_COMPONENTS,
    IV_DIALOG_COMPONENTS,
    IV_INPUT_COMPONENTS,
    IvInputErrorComponent,
    IV_LABEL_COMPONENTS,
    IV_LISTBOX_COMPONENTS,
    IV_SELECT_COMPONENTS,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './record-payment-dialog.component.html',
})
export class RecordPaymentDialogComponent implements OnChanges, OnInit {
  readonly order = input.required<UiOrder>();
  readonly currencyCode = input<string>(DEFAULT_CURRENCY_CODE);
  readonly saving = input(false);

  /** Validated submit intent; the details page dispatches the API call. */
  readonly paymentSubmit = output<RecordOrderPaymentRequest>();

  readonly visible = model(false);
  /** Form-level error for edge cases that are not field errors (e.g. unknown payment type). */
  readonly formError = signal<string | null>(null);

  protected readonly checkIcon = Check;

  /** Reactive dialog form, built once in ngOnInit; validators read the order for payment-type rules. */
  recordPaymentForm!: RecordOrderPaymentForm;

  readonly paymentMethodOptions: IvSelectOption<OrderPaymentMethod>[] = [
    { label: paymentMethodLabel(OrderPaymentMethod.Cash), value: OrderPaymentMethod.Cash },
    {
      label: paymentMethodLabel(OrderPaymentMethod.BankTransfer),
      value: OrderPaymentMethod.BankTransfer,
    },
    { label: paymentMethodLabel(OrderPaymentMethod.Cheque), value: OrderPaymentMethod.Cheque },
    { label: paymentMethodLabel(OrderPaymentMethod.Other), value: OrderPaymentMethod.Other },
  ];

  readonly isImmediatePayment = computed(() => this.order().paymentType === PaymentType.Immediate);

  /** Debt: outstanding above the money tolerance caps the payment; otherwise the cap is the order total. */
  readonly hasOutstandingBalance = computed(
    () => (this.order().amountOutstanding ?? 0) > MONEY_EPS,
  );

  private readonly amountRule = computed<{
    min: number;
    max: number;
    initialAmount: number | null;
  } | null>(() => {
    const order = this.order();
    switch (order.paymentType) {
      case PaymentType.Immediate:
        return {
          min: order.netOfTotalOrderAmount,
          max: order.netOfTotalOrderAmount,
          initialAmount: order.netOfTotalOrderAmount,
        };
      case PaymentType.Debt: {
        const outstandingBalance = this.hasOutstandingBalance()
          ? (order.amountOutstanding ?? 0)
          : null;
        return {
          min: 0.01,
          max: outstandingBalance ?? order.netOfTotalOrderAmount,
          initialAmount: outstandingBalance,
        };
      }
      default:
        return null;
    }
  });

  readonly recordPaidAmountMax = computed(
    () => this.amountRule()?.max ?? this.order().netOfTotalOrderAmount,
  );

  readonly recordPaidAmountMin = computed(
    () => this.amountRule()?.min ?? this.order().netOfTotalOrderAmount,
  );

  private readonly formBuilder = inject(FormBuilder);
  private readonly nonNullableFormBuilder = inject(NonNullableFormBuilder);

  constructor() {
    effect(() => {
      if (!this.recordPaymentForm) {
        return;
      }
      if (this.saving()) {
        this.recordPaymentForm.disable({ emitEvent: false });
      } else {
        this.recordPaymentForm.enable({ emitEvent: false });
      }
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['order'] && this.recordPaymentForm) {
      this.recordPaymentForm.controls.paidAmount.updateValueAndValidity();
    }
  }

  ngOnInit(): void {
    this.recordPaymentForm = this.buildRecordPaymentForm(this.amountRule()?.initialAmount ?? null);
  }

  onDialogShow(): void {
    this.recordPaymentForm.reset({
      paidAmount: this.amountRule()?.initialAmount ?? null,
      paymentMethod: OrderPaymentMethod.Cash,
    });
    this.formError.set(null);
  }

  closeDialog(): void {
    this.visible.set(false);
  }

  submitPayment(): void {
    const order = this.order();
    if (order.paymentType !== PaymentType.Immediate && order.paymentType !== PaymentType.Debt) {
      this.formError.set('Payment type is not set for this order.');
      return;
    }

    this.formError.set(null);
    const form = this.recordPaymentForm;
    if (form.invalid) {
      form.markAllAsTouched();
      return;
    }

    const rawValue = form.getRawValue();
    const paidAmount = rawValue.paidAmount;
    if (paidAmount === null) {
      return;
    }

    this.paymentSubmit.emit({
      paidAmount,
      paymentMethod: rawValue.paymentMethod,
      paidAt: null,
    });
  }

  private buildRecordPaymentForm(initialAmount: number | null): RecordOrderPaymentForm {
    return this.formBuilder.group({
      paidAmount: this.formBuilder.control<number | null>(initialAmount, {
        validators: [Validators.required, this.paymentAmountValidator()],
      }),
      paymentMethod: this.nonNullableFormBuilder.control(OrderPaymentMethod.Cash),
    });
  }

  private paymentAmountValidator(): ValidatorFn {
    return boundedAmountValidator(() => {
      const rule = this.amountRule();
      return rule === null ? null : { min: rule.min, max: rule.max };
    });
  }
}
