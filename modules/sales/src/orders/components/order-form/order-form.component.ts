import { DecimalPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
} from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { startWith } from 'rxjs';
import {
  Check,
  CreditCard,
  FileText,
  Lock,
  LucideAngularModule,
  Package,
  PackageOpen,
  Plus,
  ReceiptText,
  Search,
  Trash2,
  User,
} from 'lucide-angular';

import {
  IV_ALERT_COMPONENTS,
  IV_AUTOCOMPLETE_COMPONENTS,
  IV_BUTTON_COMPONENTS,
  IV_CARD_COMPONENTS,
  IV_EMPTY_STATE_COMPONENTS,
  IV_INPUT_COMPONENTS,
  IV_LABEL_COMPONENTS,
  IV_LISTBOX_COMPONENTS,
  IV_RADIO_GROUP_COMPONENTS,
  IV_TABLE_COMPONENTS,
  IV_TABS_COMPONENTS,
  IV_TAG_COMPONENTS,
  IvInputErrorComponent,
  type IvSelectOption,
  type IvTabValue,
} from '@invoria/ui';
import type { Customer } from '@invoria/customers';
import type { Product } from '@invoria/catalog';
import type { OrderItem } from '@invoria/sales/orders/models/order.entity';
import { PaymentType, paymentTypeLabel } from '@invoria/sales/orders/models/order-payment.enums';
import { DEFAULT_CURRENCY_CODE } from '@invoria/utils';

export type OrderFormTab = 'info' | 'items';

type OrderLineItemFormGroup = FormGroup<{
  id: FormControl<string>;
  productId: FormControl<string>;
  product: FormControl<Product>;
  quantity: FormControl<number>;
  price: FormControl<number>;
}>;

/** Validated payload emitted on submit; the page turns it into the API request. */
export interface OrderFormSubmitEvent {
  customerId: string;
  paymentType: PaymentType;
  items: OrderItem[];
}

interface PaymentTypeChoice extends IvSelectOption<PaymentType> {
  description: string;
}

@Component({
  selector: 'app-order-form',
  standalone: true,
  imports: [
    DecimalPipe,
    ReactiveFormsModule,
    LucideAngularModule,
    IV_ALERT_COMPONENTS,
    IV_AUTOCOMPLETE_COMPONENTS,
    IV_BUTTON_COMPONENTS,
    IV_CARD_COMPONENTS,
    IV_EMPTY_STATE_COMPONENTS,
    IV_INPUT_COMPONENTS,
    IV_LABEL_COMPONENTS,
    IV_LISTBOX_COMPONENTS,
    IV_RADIO_GROUP_COMPONENTS,
    IV_TABLE_COMPONENTS,
    IV_TABS_COMPONENTS,
    IV_TAG_COMPONENTS,
    IvInputErrorComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './order-form.component.html',
})
export class OrderFormComponent {
  protected readonly currencyCode = signal(DEFAULT_CURRENCY_CODE);
  private readonly formBuilder = inject(FormBuilder);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly infoTabIcon = FileText;
  protected readonly itemsTabIcon = Package;
  protected readonly emptyItemsIcon = PackageOpen;
  protected readonly userIcon = User;
  protected readonly creditCardIcon = CreditCard;
  protected readonly lockIcon = Lock;
  protected readonly searchIcon = Search;
  protected readonly plusIcon = Plus;
  protected readonly trashIcon = Trash2;
  protected readonly checkIcon = Check;
  protected readonly summaryIcon = ReceiptText;

  readonly mode = input<'create' | 'edit'>('create');
  readonly orderNumber = input('');
  readonly totalAmount = input(0);
  readonly saving = input(false);

  readonly customers = input<Customer[]>([]);
  readonly isCustomerLoading = input(false);

  readonly products = input<Product[]>([]);
  readonly isProductLoading = input(false);

  readonly initialCustomer = input<Customer | null>(null);
  readonly initialPaymentType = input<PaymentType>(PaymentType.Immediate);
  readonly initialItems = input<OrderItem[]>([]);

  readonly paymentTypeOptions: PaymentTypeChoice[] = [
    {
      label: paymentTypeLabel(PaymentType.Immediate),
      value: PaymentType.Immediate,
      description: 'Paid in full when the order is placed.',
    },
    {
      label: paymentTypeLabel(PaymentType.Debt),
      value: PaymentType.Debt,
      description: 'Recorded as an outstanding balance due.',
    },
  ];

  readonly paymentTypeLabel = paymentTypeLabel;

  readonly activeTab = signal<OrderFormTab>('info');
  readonly formError = signal<string | null>(null);
  readonly quickAddError = signal<string | null>(null);

  readonly orderForm = this.formBuilder.group({
    customer: this.formBuilder.control<Customer | null>(null),
    paymentType: this.formBuilder.nonNullable.control(PaymentType.Immediate),
    product: this.formBuilder.control<Product | null>(null),
    quantity: this.formBuilder.nonNullable.control(1, [Validators.min(1)]),
    price: this.formBuilder.nonNullable.control(0, [Validators.min(0)]),
    items: this.formBuilder.array<OrderLineItemFormGroup>([]),
  });

  private readonly itemsRevision = signal(0);

  private readonly itemsValue = computed(() => {
    this.itemsRevision();
    return this.orderForm.controls.items.getRawValue();
  });

  private readonly customerValue = toSignal(this.orderForm.controls.customer.valueChanges, {
    initialValue: this.orderForm.controls.customer.value,
  });

  private readonly paymentTypeValue = toSignal(
    this.orderForm.controls.paymentType.valueChanges.pipe(
      startWith(this.orderForm.controls.paymentType.value),
    ),
    { initialValue: this.orderForm.controls.paymentType.value },
  );

  private readonly customerTouched = signal(false);

  private readonly draftQuantity = toSignal(
    this.orderForm.controls.quantity.valueChanges.pipe(
      startWith(this.orderForm.controls.quantity.value),
    ),
    { initialValue: this.orderForm.controls.quantity.value },
  );

  private readonly draftPrice = toSignal(
    this.orderForm.controls.price.valueChanges.pipe(startWith(this.orderForm.controls.price.value)),
    { initialValue: this.orderForm.controls.price.value },
  );

  readonly totalItemsCount = computed(() =>
    this.itemsValue().reduce((total, lineItem) => total + (lineItem.quantity ?? 0), 0),
  );

  readonly lineItemsCount = computed(() => this.itemsValue().length);

  readonly draftLineSubtotal = computed(() => {
    const quantity = this.draftQuantity() ?? 0;
    const price = this.draftPrice() ?? 0;
    if (quantity < 1 || price < 0) {
      return 0;
    }
    return quantity * price;
  });

  readonly liveSubtotal = computed(() =>
    this.itemsValue().reduce(
      (total, lineItem) => total + (lineItem.price ?? 0) * (lineItem.quantity ?? 0),
      0,
    ),
  );

  readonly liveTotalAmount = computed(() => {
    const items = this.itemsValue();
    if (items.length === 0) {
      return this.totalAmount();
    }
    return this.liveSubtotal();
  });

  readonly hasCustomerError = computed(
    () => this.mode() === 'create' && this.customerTouched() && !this.customerValue()?.id?.trim(),
  );

  readonly isFormValid = computed(() => {
    const hasCustomer = this.mode() === 'edit' || Boolean(this.customerValue()?.id?.trim());
    const paymentType = this.paymentTypeValue();
    const hasPaymentType =
      paymentType === PaymentType.Immediate || paymentType === PaymentType.Debt;
    const items = this.itemsValue();
    const hasValidItems =
      items.length > 0 &&
      items.every(
        (lineItem) =>
          Number.isFinite(lineItem.quantity) &&
          lineItem.quantity >= 1 &&
          Number.isFinite(lineItem.price) &&
          lineItem.price >= 0,
      );

    return hasCustomer && hasPaymentType && hasValidItems;
  });

  readonly submit = output<OrderFormSubmitEvent>();
  readonly cancel = output<void>();
  readonly searchCustomers = output<{ query: string }>();
  readonly searchProducts = output<{ query: string }>();
  readonly customerDropdownOpen = output<void>();
  readonly productDropdownOpen = output<void>();
  readonly itemsChange = output<OrderItem[]>();

  constructor() {
    this.syncInitialCustomer();
    this.syncInitialPaymentType();
    this.syncInitialItems();

    this.orderForm.controls.items.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.itemsRevision.update((current) => current + 1);
        this.itemsChange.emit(this.currentItems());
      });

    effect(() => {
      const customerControl = this.orderForm.controls.customer;
      const customerValidators = this.mode() === 'create' ? [Validators.required] : [];
      customerControl.setValidators(customerValidators);
      customerControl.updateValueAndValidity({ emitEvent: false });
    });

    effect(() => {
      const isSaving = this.saving();
      const isEdit = this.mode() === 'edit';
      if (isSaving || isEdit) {
        this.orderForm.controls.customer.disable({ emitEvent: false });
      } else {
        this.orderForm.controls.customer.enable({ emitEvent: false });
      }

      if (isSaving) {
        this.orderForm.controls.paymentType.disable({ emitEvent: false });
      } else {
        this.orderForm.controls.paymentType.enable({ emitEvent: false });
      }
    });

    effect(() => {
      const selectedCustomer = this.customerValue();
      if (selectedCustomer?.id?.trim() && this.activeTab() === 'info') {
        untracked(() => this.formError.set(null));
      }
    });

    effect(() => {
      const currentItems = this.itemsValue();
      if (currentItems.length > 0 && this.activeTab() === 'items') {
        untracked(() => this.formError.set(null));
      }
    });
  }

  lineItemTotal(lineItemGroup: OrderLineItemFormGroup): number {
    return lineItemGroup.controls.price.value * lineItemGroup.controls.quantity.value;
  }

  compareById = <TItem extends { id: string }>(left: TItem | null, right: TItem | null): boolean =>
    left?.id === right?.id;

  onCustomerOpenChange(isOpen: boolean): void {
    if (isOpen) {
      this.customerDropdownOpen.emit();
    }
  }

  onProductOpenChange(isOpen: boolean): void {
    if (isOpen) {
      this.productDropdownOpen.emit();
    }
  }

  onCustomerCleared(): void {
    this.searchCustomers.emit({ query: '' });
  }

  onProductSelect(product: Product | readonly Product[] | null): void {
    const selectedProduct = Array.isArray(product) ? null : (product as Product | null);
    if (!selectedProduct?.id) {
      return;
    }
    this.orderForm.controls.quantity.setValue(1);
    this.orderForm.controls.price.setValue(selectedProduct.price);
    this.quickAddError.set(null);
  }

  clearProductSelection(): void {
    this.orderForm.controls.product.setValue(null);
    this.orderForm.controls.quantity.setValue(1);
    this.orderForm.controls.price.setValue(0);
    this.quickAddError.set(null);
    this.searchProducts.emit({ query: '' });
  }

  onQuickAddKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      event.preventDefault();
      this.addItem();
    }
  }

  addItem(): void {
    const product = this.orderForm.controls.product.value;
    if (!product) {
      return;
    }

    const quantity = this.orderForm.controls.quantity.value;
    const price = this.orderForm.controls.price.value;

    if (quantity < 1 || !Number.isFinite(quantity)) {
      this.quickAddError.set('Quantity must be at least 1.');
      return;
    }

    if (price < 0 || !Number.isFinite(price)) {
      this.quickAddError.set('Unit price cannot be negative.');
      return;
    }

    this.quickAddError.set(null);

    const items = this.orderForm.controls.items;
    const existingIndex = items
      .getRawValue()
      .findIndex((lineItem) => lineItem.productId === product.id);
    if (existingIndex > -1) {
      const existing = items.at(existingIndex);
      existing.controls.quantity.setValue(existing.controls.quantity.value + quantity);
    } else {
      items.push(
        this.formBuilder.group({
          id: this.formBuilder.nonNullable.control(''),
          productId: this.formBuilder.nonNullable.control(product.id),
          product: this.formBuilder.nonNullable.control(product),
          quantity: this.formBuilder.nonNullable.control(quantity, [Validators.min(1)]),
          price: this.formBuilder.nonNullable.control(price, [Validators.min(0)]),
        }),
      );
    }

    this.clearProductSelection();
  }

  removeItem(index: number): void {
    this.orderForm.controls.items.removeAt(index);
  }

  onTabChange(value: IvTabValue | null | undefined): void {
    if (value === 'info' || value === 'items') {
      this.activeTab.set(value);
    }
  }

  formSubmit(event: Event): void {
    event.preventDefault();
    this.orderForm.markAllAsTouched();
    this.customerTouched.set(true);

    const infoError = this.validateInfoTab();
    if (infoError) {
      this.formError.set(infoError);
      this.activeTab.set('info');
      return;
    }

    const itemsError = this.validateItemsTab();
    if (itemsError) {
      this.formError.set(itemsError);
      this.activeTab.set('items');
      return;
    }

    this.formError.set(null);
    this.submit.emit(this.buildSubmitPayload());
  }

  private buildSubmitPayload(): OrderFormSubmitEvent {
    return {
      customerId: this.orderForm.controls.customer.value?.id?.trim() ?? '',
      paymentType: this.orderForm.controls.paymentType.value,
      items: this.currentItems(),
    };
  }

  private currentItems(): OrderItem[] {
    return this.orderForm.controls.items.getRawValue();
  }

  private validateInfoTab(): string | null {
    if (this.mode() === 'create' && !this.orderForm.controls.customer.value?.id?.trim()) {
      return 'Please select a customer before saving the order.';
    }
    return null;
  }

  private validateItemsTab(): string | null {
    const items = this.currentItems();
    if (!items.length) {
      return 'Add at least one product before saving the order.';
    }
    const hasInvalidItem = items.some((item) => item.quantity < 1 || item.price < 0);
    if (hasInvalidItem) {
      return 'Each line item must have a quantity of at least 1 and a non-negative unit price.';
    }
    return null;
  }

  private syncInitialCustomer(): void {
    effect(() => {
      const initialCustomer = this.initialCustomer();
      if (!initialCustomer) {
        return;
      }
      const currentCustomer = untracked(() => this.orderForm.controls.customer.value);
      if (currentCustomer?.id === initialCustomer.id) {
        return;
      }
      untracked(() => this.orderForm.controls.customer.setValue(initialCustomer));
    });
  }

  private syncInitialPaymentType(): void {
    effect(() => {
      const initialPaymentType = this.initialPaymentType();
      const currentPaymentType = untracked(() => this.orderForm.controls.paymentType.value);
      if (currentPaymentType === initialPaymentType) {
        return;
      }
      untracked(() => this.orderForm.controls.paymentType.setValue(initialPaymentType));
    });
  }

  private syncInitialItems(): void {
    effect(() => {
      const initialItems = this.initialItems();
      const currentItems = untracked(() => this.currentItems());
      if (this.lineItemsEqual(initialItems, currentItems)) {
        return;
      }
      untracked(() => this.replaceLineItems(initialItems));
    });
  }

  private replaceLineItems(items: readonly OrderItem[]): void {
    const itemsArray = this.orderForm.controls.items;
    itemsArray.clear({ emitEvent: false });
    items.forEach((item) => itemsArray.push(this.buildLineItemGroup(item), { emitEvent: false }));
    this.itemsRevision.update((current) => current + 1);
  }

  private buildLineItemGroup(item: OrderItem): OrderLineItemFormGroup {
    return this.formBuilder.group({
      id: this.formBuilder.nonNullable.control(item.id),
      productId: this.formBuilder.nonNullable.control(item.productId),
      product: this.formBuilder.nonNullable.control(item.product),
      quantity: this.formBuilder.nonNullable.control(item.quantity, [Validators.min(1)]),
      price: this.formBuilder.nonNullable.control(item.price, [Validators.min(0)]),
    });
  }

  private lineItemsEqual(left: readonly OrderItem[], right: readonly OrderItem[]): boolean {
    if (left.length !== right.length) {
      return false;
    }
    return left.every((leftItem, itemIndex) => {
      const rightItem = right[itemIndex];
      return (
        leftItem.id === rightItem.id &&
        leftItem.productId === rightItem.productId &&
        leftItem.product.name === rightItem.product.name &&
        leftItem.quantity === rightItem.quantity &&
        leftItem.price === rightItem.price
      );
    });
  }
}
