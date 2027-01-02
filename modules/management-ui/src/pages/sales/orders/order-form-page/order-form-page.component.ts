import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import {
  EMPTY,
  Subject,
  catchError,
  debounceTime,
  finalize,
  map,
  merge,
  of,
  switchMap,
  take,
  tap
} from 'rxjs';
import { ArrowLeft, LucideAngularModule } from 'lucide-angular';
import {
  IV_BUTTON_COMPONENTS,
  IV_CARD_COMPONENTS,
  IV_PAGE_HEADER_COMPONENTS,
  IvToastService,
} from '@invoria/ui';

import { OrdersApiService } from '@invoria/sales/orders/services/orders-api.service';
import { Store } from '@ngrx/store';
import { ORDERS_LIST_ACTIONS } from '@invoria/sales/orders/store/orders-list/orders-list.actions';
import {
  OrderFormComponent,
  type OrderFormSubmitEvent
} from '@invoria/sales/orders/components/order-form/order-form.component';
import type { Customer } from '@invoria/customers';
import { customerSearchListRequest } from '@invoria/customers';
import type { Product } from '@invoria/catalog';
import { productSearchListRequest } from '@invoria/catalog';
import { CustomersApiService } from '@invoria/customers';
import { ProductsApiService } from '@invoria/catalog';
import type { OrderItem } from '@invoria/sales/orders/models/order.entity';
import { PaymentType } from '@invoria/sales/orders/models/order-payment.enums';
import { draftItemsToLineItems, orderToUiOrder } from '@invoria/sales/orders/models/order-ui.mapper';
import { presentApiError } from '@invoria/core';
import { ApiHttpError } from '@invoria/core';
import { SEARCH_DEBOUNCE_MS } from '@invoria/utils';

@Component({
  selector: 'app-order-form-page',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    IV_BUTTON_COMPONENTS,
    IV_CARD_COMPONENTS,
    IV_PAGE_HEADER_COMPONENTS,
    OrderFormComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './order-form-page.component.html'
})
export class OrderFormPageComponent {
  private readonly destroyRef = inject(DestroyRef);
  private readonly ordersApi = inject(OrdersApiService);
  private readonly store = inject(Store);
  private readonly productsApi = inject(ProductsApiService);
  private readonly customersApi = inject(CustomersApiService);
  private readonly toastService = inject(IvToastService);
  protected readonly backIcon = ArrowLeft;
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  private readonly productQuery$ = new Subject<string | null>();
  private readonly productImmediate$ = new Subject<string | null>();
  private readonly productSearchCache = new Map<string, Product[]>();
  private readonly customerQuery$ = new Subject<string | null>();
  private readonly customerImmediate$ = new Subject<string | null>();
  private readonly customerSearchCache = new Map<string, Customer[]>();

  readonly mode = computed<'create' | 'edit'>(() =>
    this.route.snapshot.data['mode'] === 'edit' ? 'edit' : 'create'
  );
  readonly orderId = computed(() => this.route.snapshot.paramMap.get('id'));

  loading = signal(false);
  saving = signal(false);
  orderNumber = signal('');
  totalAmount = signal(0);

  products = signal<Product[]>([]);
  isProductLoading = signal(false);

  customers = signal<Customer[]>([]);
  isCustomerLoading = signal(false);

  /** Form seeds for edit mode; the form owns the editable state afterwards. */
  initialCustomer = signal<Customer | null>(null);
  initialPaymentType = signal<PaymentType>(PaymentType.Immediate);
  initialItems = signal<OrderItem[]>([]);

  constructor() {
    merge(
      this.productQuery$.pipe(debounceTime(SEARCH_DEBOUNCE_MS)),
      this.productImmediate$
    )
      .pipe(
        switchMap((query) => {
          if (query === null) {
            return EMPTY;
          }
          const cached = this.productSearchCache.get(query);
          if (cached !== undefined) {
            return of(cached);
          }
          this.isProductLoading.set(true);
          return this.productsApi.searchProducts(productSearchListRequest, query).pipe(
            tap((rows) => this.productSearchCache.set(query, rows)),
            catchError(() => of([] as Product[])),
            finalize(() => this.isProductLoading.set(false))
          );
        }),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((products) => this.products.set(products));

    merge(
      this.customerQuery$.pipe(debounceTime(SEARCH_DEBOUNCE_MS)),
      this.customerImmediate$
    )
      .pipe(
        switchMap((query) => {
          if (query === null) {
            return EMPTY;
          }
          const cached = this.customerSearchCache.get(query);
          if (cached !== undefined) {
            return of(cached);
          }
          this.isCustomerLoading.set(true);
          return this.customersApi.searchCustomers(customerSearchListRequest, query).pipe(
            tap((rows) => this.customerSearchCache.set(query, rows)),
            catchError(() => of([] as Customer[])),
            finalize(() => this.isCustomerLoading.set(false))
          );
        }),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((customers) => this.customers.set(customers));

    if (this.mode() === 'edit' && this.orderId()) {
      this.loadOrder(this.orderId() as string);
    }
  }

  goBack(): void {
    if (this.mode() === 'edit' && this.orderId()) {
      void this.router.navigate(['../../'], { relativeTo: this.route });
      return;
    }
    void this.router.navigate(['../'], { relativeTo: this.route });
  }

  submit(event: OrderFormSubmitEvent): void {
    if (this.saving()) {
      return;
    }

    if (this.mode() === 'create' && !event.customerId.trim()) {
      this.toastService.warning('Please search and select a customer.', 'Customer required');
      return;
    }

    if (!event.items.length) {
      this.toastService.warning('Add at least one line item.', 'Items required');
      return;
    }

    this.saving.set(true);
    if (this.mode() === 'create') {
      this.createOrder(event);
      return;
    }
    this.updateOrderItems(event);
  }

  onItemsChange(items: OrderItem[]): void {
    this.totalAmount.set(
      items.reduce((total, item) => total + item.price * item.quantity, 0)
    );
  }

  private createOrder(event: OrderFormSubmitEvent): void {
    this.ordersApi
      .createOrder({
        customerId: event.customerId,
        items: draftItemsToLineItems(event.items),
        paymentType: event.paymentType
      })
      .pipe(
        take(1),
        map((response) => {
          if (!response.isSuccess || !response.result) {
            throw response.error ? new ApiHttpError(response.error) : new Error('Failed to create order.');
          }
          return response.result;
        }),
        catchError((error: unknown) => {
          this.showCreateError(error);
          return EMPTY;
        }),
        finalize(() => this.saving.set(false))
      )
      .subscribe((result) => {
        this.store.dispatch(ORDERS_LIST_ACTIONS.orderCreated({ order: orderToUiOrder(result) }));
        this.toastService.success('Order created successfully.', 'Success');
        void this.router.navigate(['../', result.id], { relativeTo: this.route });
      });
  }

  private updateOrderItems(event: OrderFormSubmitEvent): void {
    this.ordersApi
      .updateOrderItems(this.orderId() as string, {
        items: draftItemsToLineItems(event.items)
      })
      .pipe(
        take(1),
        finalize(() => this.saving.set(false))
      )
      .subscribe({
        next: (response) => {
          if (!response.isSuccess || !response.result) {
            this.presentToast(presentApiError(response.error).toast);
            return;
          }
          this.store.dispatch(
            ORDERS_LIST_ACTIONS.orderUpdated({ order: orderToUiOrder(response.result) })
          );
          this.toastService.success('Order updated successfully.', 'Success');
          void this.router.navigate(['../../', response.result.id], { relativeTo: this.route });
        },
        error: (error: unknown) => {
          this.presentToast(presentApiError(error).toast);
        }
      });
  }

  loadInitialProducts(): void {
    if (this.productSearchCache.has('') || this.isProductLoading()) {
      return;
    }
    this.productQuery$.next(null);
    this.productImmediate$.next('');
  }

  loadInitialCustomers(): void {
    if (this.customerSearchCache.has('') || this.isCustomerLoading()) {
      return;
    }
    this.customerQuery$.next(null);
    this.customerImmediate$.next('');
  }

  searchProducts(event: { query: string }): void {
    const query = (event.query ?? '').trim();
    const cached = this.productSearchCache.get(query);
    if (cached !== undefined) {
      this.productQuery$.next(null);
      this.productImmediate$.next(null);
      this.products.set([...cached]);
      this.isProductLoading.set(false);
      return;
    }
    this.productQuery$.next(query);
  }

  searchCustomers(event: { query: string }): void {
    const query = (event.query ?? '').trim();
    const cached = this.customerSearchCache.get(query);
    if (cached !== undefined) {
      this.customerQuery$.next(null);
      this.customerImmediate$.next(null);
      this.customers.set([...cached]);
      this.isCustomerLoading.set(false);
      return;
    }
    this.customerQuery$.next(query);
  }

  private loadOrder(id: string): void {
    this.loading.set(true);
    this.ordersApi
      .getOrder(id)
      .pipe(
        take(1),
        finalize(() => this.loading.set(false))
      )
      .subscribe({
        next: (response) => {
          if (!response.isSuccess || !response.result) {
            this.presentToast(presentApiError(response.error).toast);
            return;
          }
          const full = orderToUiOrder(response.result);
          this.orderNumber.set(full.orderNumber);
          this.initialItems.set([...(full.items || [])]);
          this.totalAmount.set(full.netOfTotalOrderAmount);
          this.initialPaymentType.set(full.paymentType ?? PaymentType.Immediate);
          this.initialCustomer.set(
            full.customerId ? ({ id: full.customerId, name: full.customerName } as Customer) : null
          );
        },
        error: (error: unknown) => {
          this.presentToast(presentApiError(error).toast);
        }
      });
  }

  private showCreateError(error: unknown): void {
    this.presentToast(presentApiError(error).toast);
  }

  private presentToast(toast: { severity: 'error' | 'warn'; summary: string; detail: string }): void {
    if (toast.severity === 'warn') {
      this.toastService.warning(toast.detail, toast.summary);
    } else {
      this.toastService.error(toast.detail, toast.summary);
    }
  }
}
