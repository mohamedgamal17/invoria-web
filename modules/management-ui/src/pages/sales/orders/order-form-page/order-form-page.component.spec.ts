import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { CommonModule } from '@angular/common';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { ActivatedRoute, convertToParamMap, Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { provideStore, provideState } from '@ngrx/store';

import {
  ORDERS_LIST_FEATURE_KEY,
  ordersListReducer,
} from '@invoria/sales/orders/store/orders-list/orders-list.reducer';

import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { IvToastService } from '@invoria/ui';

import { OrderFormPageComponent } from './order-form-page.component';
import { OrdersApiService } from '@invoria/sales/orders/services/orders-api.service';
import { CustomersApiService } from '@invoria/customers';
import { ProductsApiService } from '@invoria/catalog';
import type { Order } from '@invoria/sales/orders/models/order.entity';
import { OrderStatus } from '@invoria/sales/orders/models/order.entity';
import type { Product } from '@invoria/catalog';
import { PaymentStatus, PaymentType } from '@invoria/sales/orders/models/order-payment.enums';

describe('OrderFormPageComponent', () => {
  let fixture: ComponentFixture<OrderFormPageComponent>;
  let component: OrderFormPageComponent;
  let createOrder: ReturnType<typeof vi.fn>;
  let getOrder: ReturnType<typeof vi.fn>;
  let updateOrderItems: ReturnType<typeof vi.fn>;
  let toastWarning: ReturnType<typeof vi.fn>;
  let navigate: ReturnType<typeof vi.fn>;
  let searchProducts: ReturnType<typeof vi.fn>;
  let searchCustomers: ReturnType<typeof vi.fn>;

  const product: Product = {
    id: 'p1',
    name: 'Widget',
    price: 10,
    stock: { actualQuantity: 0, reservedQuantity: 0 },
    createdAt: ''
  };

  const loadedOrder: Order = {
    id: 'ord_edit',
    createdAt: '2026-04-01T12:00:00.000Z',
    createdBy: 'u',
    lastModifiedAt: '2026-04-01T12:00:00.000Z',
    lastModifiedBy: 'u',
    orderNumber: 'ORD-E',
    customerId: 'c1',
    customer: { id: 'c1', name: 'Alice', createdAt: '2026-01-01T00:00:00.000Z' },
    status: OrderStatus.Pending,
    paymentType: PaymentType.Immediate,
    paymentStatus: PaymentStatus.Paid,
    amountPaid: 10,
    amountOutstanding: 0,
    returnItems: [],
    subtotalAmount: 10,
    netOrderAmount: 10,
    returnsAmount: 0,
    amountDue: 0,
    payments: [],
    orderAllocated: false,
    items: [{ id: 'line-1', productId: 'p1', quantity: 2, price: 5, product }]
  };

  async function setup(opts: { mode: 'create' | 'edit'; id?: string }) {
    TestBed.resetTestingModule();
    createOrder = vi.fn().mockReturnValue(
      of({
        isSuccess: true as const,
        result: { ...loadedOrder, id: 'ord_new' }
      })
    );
    getOrder = vi.fn().mockReturnValue(
      of({
        isSuccess: true as const,
        result: loadedOrder
      })
    );
    updateOrderItems = vi.fn().mockReturnValue(
      of({
        isSuccess: true as const,
        result: loadedOrder
      })
    );
    toastWarning = vi.fn();
    navigate = vi.fn().mockResolvedValue(true);
    searchProducts = vi.fn().mockReturnValue(of([]));
    searchCustomers = vi.fn().mockReturnValue(of([]));

    const snapshot =
      opts.mode === 'edit' && opts.id
        ? {
            data: { mode: 'edit' },
            paramMap: convertToParamMap({ id: opts.id })
          }
        : {
            data: {},
            paramMap: convertToParamMap({})
          };

    await TestBed.configureTestingModule({
      imports: [OrderFormPageComponent, NoopAnimationsModule],
      providers: [
        {
          provide: IvToastService,
          useValue: {
            success: vi.fn(),
            warning: toastWarning,
            error: vi.fn(),
            info: vi.fn(),
          },
        },
        provideStore({}),
        provideState(ORDERS_LIST_FEATURE_KEY, ordersListReducer),
        {
          provide: OrdersApiService,
          useValue: {
            createOrder,
            getOrder,
            updateOrderItems,
            acceptOrder: vi.fn(),
            requestRevisionOrder: vi.fn(),
            completeOrder: vi.fn(),
            cancelOrder: vi.fn(),
            listOrders: vi.fn(),
            recordOrderPayment: vi.fn()
          }
        },
        {
          provide: CustomersApiService,
          useValue: { searchCustomers }
        },
        {
          provide: ProductsApiService,
          useValue: { searchProducts }
        },
        {
          provide: ActivatedRoute,
          useValue: { snapshot }
        },
        {
          provide: Router,
          useValue: { navigate }
        }
      ]
    })
      .overrideComponent(OrderFormPageComponent, {
        set: {
          template: '<section></section>',
          imports: [CommonModule, ButtonModule, CardModule]
        }
      })
      .compileComponents();

    fixture = TestBed.createComponent(OrderFormPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  }

  beforeEach(async () => {
    await setup({ mode: 'create' });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('debounces searchProducts and passes last distinct query', async () => {
    vi.useFakeTimers();

    component.searchProducts({ query: 'a' });
    component.searchProducts({ query: 'ab' });
    expect(searchProducts).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(700);
    expect(searchProducts).toHaveBeenCalledTimes(1);
    expect(searchProducts).toHaveBeenCalledWith(expect.anything(), 'ab');
  });

  it('debounces searchCustomers and passes last distinct query', async () => {
    vi.useFakeTimers();

    component.searchCustomers({ query: 'x' });
    component.searchCustomers({ query: 'xy' });
    expect(searchCustomers).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(700);
    expect(searchCustomers).toHaveBeenCalledTimes(1);
    expect(searchCustomers).toHaveBeenCalledWith(expect.anything(), 'xy');
  });

  it('reuses cached products when the same query is searched again', async () => {
    vi.useFakeTimers();
    const widget = {
      id: 'p1',
      name: 'Widget',
      price: 10,
      stock: { actualQuantity: 0, reservedQuantity: 0 },
      createdAt: ''
    };
    searchProducts.mockImplementation((_: unknown, query: string) =>
      of(query === 'ab' ? [widget] : [])
    );

    component.searchProducts({ query: 'ab' });
    await vi.advanceTimersByTimeAsync(700);
    expect(searchProducts).toHaveBeenCalledTimes(1);
    expect(component.products()).toEqual([widget]);

    component.searchProducts({ query: 'ab' });
    await vi.advanceTimersByTimeAsync(700);
    expect(searchProducts).toHaveBeenCalledTimes(1);
    expect(component.products()).toEqual([widget]);
  });

  it('loadInitialCustomers loads immediately on first open and caches the list', () => {
    const alice = { id: 'c1', name: 'Alice', createdAt: '2026-01-01T00:00:00.000Z' };
    searchCustomers.mockReturnValue(of([alice]));

    component.loadInitialCustomers();
    expect(searchCustomers).toHaveBeenCalledTimes(1);
    expect(searchCustomers).toHaveBeenCalledWith(expect.anything(), '');
    expect(component.customers()).toEqual([alice]);

    // Subsequent opens reuse the cache without calling the API again
    component.loadInitialCustomers();
    expect(searchCustomers).toHaveBeenCalledTimes(1);
    expect(component.customers()).toEqual([alice]);
  });

  it('loadInitialProducts loads immediately on first open and caches the list', () => {
    searchProducts.mockReturnValue(of([product]));

    component.loadInitialProducts();
    expect(searchProducts).toHaveBeenCalledTimes(1);
    expect(searchProducts).toHaveBeenCalledWith(expect.anything(), '');
    expect(component.products()).toEqual([product]);

    component.loadInitialProducts();
    expect(searchProducts).toHaveBeenCalledTimes(1);
    expect(component.products()).toEqual([product]);
  });

  it('retries initial customer load when the previous request errored', () => {
    const alice = { id: 'c1', name: 'Alice', createdAt: '2026-01-01T00:00:00.000Z' };
    searchCustomers
      .mockReturnValueOnce(throwError(() => new Error('Network error')))
      .mockReturnValueOnce(of([alice]));

    component.loadInitialCustomers();
    expect(searchCustomers).toHaveBeenCalledTimes(1);
    expect(component.customers()).toEqual([]);

    component.loadInitialCustomers();
    expect(searchCustomers).toHaveBeenCalledTimes(2);
    expect(component.customers()).toEqual([alice]);
  });

  it('reuses cached customers when searching the same query or restoring initial list on clear', async () => {
    vi.useFakeTimers();
    const alice = { id: 'c1', name: 'Alice', createdAt: '2026-01-01T00:00:00.000Z' };
    const bob = { id: 'c2', name: 'Bob', createdAt: '2026-01-01T00:00:00.000Z' };
    searchCustomers.mockImplementation((_: unknown, query: string) =>
      of(query === 'bo' ? [bob] : [alice, bob])
    );

    component.loadInitialCustomers();
    expect(searchCustomers).toHaveBeenCalledTimes(1);
    expect(component.customers()).toEqual([alice, bob]);

    component.searchCustomers({ query: 'bo' });
    await vi.advanceTimersByTimeAsync(700);
    expect(searchCustomers).toHaveBeenCalledTimes(2);
    expect(component.customers()).toEqual([bob]);

    // Repeat query hits cache
    component.searchCustomers({ query: 'bo' });
    await vi.advanceTimersByTimeAsync(700);
    expect(searchCustomers).toHaveBeenCalledTimes(2);
    expect(component.customers()).toEqual([bob]);

    // Clearing selection restores initial list from cache with no API call
    component.searchCustomers({ query: '' });
    expect(searchCustomers).toHaveBeenCalledTimes(2);
    expect(component.customers()).toEqual([alice, bob]);
  });

  it('cancels pending debounced search when restoring cached initial list', async () => {
    vi.useFakeTimers();
    const alice = { id: 'c1', name: 'Alice', createdAt: '2026-01-01T00:00:00.000Z' };
    const bob = { id: 'c2', name: 'Bob', createdAt: '2026-01-01T00:00:00.000Z' };
    searchCustomers.mockImplementation((_: unknown, query: string) =>
      of(query === 'bo' ? [bob] : [alice])
    );

    component.loadInitialCustomers();
    expect(searchCustomers).toHaveBeenCalledTimes(1);

    component.searchCustomers({ query: 'bo' });
    component.searchCustomers({ query: '' });
    await vi.advanceTimersByTimeAsync(700);

    expect(searchCustomers).toHaveBeenCalledTimes(1);
    expect(component.customers()).toEqual([alice]);

    searchProducts.mockImplementation((_: unknown, query: string) =>
      of(query === 'wi' ? [product] : [product])
    );
    component.loadInitialProducts();
    expect(searchProducts).toHaveBeenCalledTimes(1);

    component.searchProducts({ query: 'wi' });
    component.searchProducts({ query: '' });
    await vi.advanceTimersByTimeAsync(700);

    expect(searchProducts).toHaveBeenCalledTimes(1);
    expect(component.products()).toEqual([product]);
  });

  it('create mode does not load order by id', () => {
    expect(getOrder).not.toHaveBeenCalled();
  });

  it('submit warns when the payload has no customer id in create mode', () => {
    component.submit({
      customerId: '  ',
      paymentType: PaymentType.Immediate,
      items: [{ id: 'line-1', productId: 'p1', quantity: 1, price: 10, product }]
    });
    expect(toastWarning).toHaveBeenCalledWith(
      'Please search and select a customer.',
      'Customer required'
    );
    expect(createOrder).not.toHaveBeenCalled();
  });

  it('submit creates order and navigates to detail', () => {
    component.submit({
      customerId: 'c1',
      paymentType: PaymentType.Immediate,
      items: [{ id: 'line-1', productId: 'p1', quantity: 1, price: 10, product }]
    });
    expect(createOrder).toHaveBeenCalledWith(
      expect.objectContaining({ customerId: 'c1', paymentType: PaymentType.Immediate })
    );
    expect(navigate).toHaveBeenCalledWith(['../', 'ord_new'], expect.anything());
  });

  it('onItemsChange keeps the displayed total in sync with the form lines', () => {
    component.onItemsChange([
      { id: 'line-1', productId: 'p1', quantity: 2, price: 10, product },
      { id: 'line-2', productId: 'p2', quantity: 1, price: 5, product: { ...product, id: 'p2' } }
    ]);
    expect(component.totalAmount()).toBe(25);
  });

  it('edit mode loads order on init', async () => {
    await setup({ mode: 'edit', id: 'ord_edit' });
    expect(getOrder).toHaveBeenCalledWith('ord_edit');
    expect(component.orderNumber()).toBe('ORD-E');
  });
});
