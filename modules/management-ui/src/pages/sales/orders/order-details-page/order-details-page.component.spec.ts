import { describe, it, expect, vi, beforeEach } from 'vitest';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

if (!globalThis.ResizeObserver) {
  globalThis.ResizeObserver = class {
    observe(): void {}
    unobserve(): void {}
    disconnect(): void {}
  } as unknown as typeof ResizeObserver;
}
import { ActivatedRoute, convertToParamMap, Router } from '@angular/router';
import { of, EMPTY } from 'rxjs';
import { provideStore, provideState } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';

import { MessageService } from 'primeng/api';

import { IvConfirmDialogService } from '@invoria/ui';

import {
  ORDERS_LIST_FEATURE_KEY,
  ordersListReducer,
} from '@invoria/sales/orders/store/orders-list/orders-list.reducer';
import {
  ORDER_DETAILS_FEATURE_KEY,
  OrderDetailsTab,
  orderDetailsReducer,
} from '@invoria/sales/orders/store/order-details/order-details.reducer';
import { OrderDetailsEffects } from '@invoria/sales/orders/store/order-details/order-details.effects';
import { OrderDetailsUrlEffects } from '@invoria/sales/orders/store/order-details-url/order-details-url.effects';

import { OrderDetailsPageComponent } from './order-details-page.component';
import { OrdersApiService } from '@invoria/sales/orders/services/orders-api.service';
import { OrderActionFacade } from '@invoria/sales/orders/services/order-action.facade';
import type { Order } from '@invoria/sales/orders/models/order.entity';
import { OrderStatus } from '@invoria/sales/orders/models/order.entity';
import { getAvailableOrderActions } from '@invoria/sales/orders/models/order-actions';
import { canReturnOrderItems } from '@invoria/sales/orders/models/order-return-items';
import { OrderPaymentMethod, PaymentStatus, PaymentType } from '@invoria/sales/orders/models/order-payment.enums';

describe('OrderDetailsPageComponent', () => {
  let fixture: ComponentFixture<OrderDetailsPageComponent>;
  let component: OrderDetailsPageComponent;
  let getOrder: ReturnType<typeof vi.fn>;
  let recordOrderPayment: ReturnType<typeof vi.fn>;
  let mockFacade: { execute: ReturnType<typeof vi.fn>; meta: ReturnType<typeof vi.fn> };

  const baseOrder: Order = {
    id: 'ord_1',
    createdAt: '2026-04-01T12:00:00.000Z',
    createdBy: 'u',
    lastModifiedAt: '2026-04-01T12:00:00.000Z',
    lastModifiedBy: 'u',
    orderNumber: 'ORD-42',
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
    orderAllocated: true,
    items: [
      {
        id: 'line-1',
        productId: 'p1',
        quantity: 1,
        price: 10,
        product: {
          id: 'p1',
          name: 'Widget',
          price: 10,
          stock: { actualQuantity: 0, reservedQuantity: 0 },
          createdAt: '',
        },
      },
    ],
  };

  async function setup(paramMap: Record<string, string>) {
    TestBed.resetTestingModule();
    getOrder = vi.fn().mockReturnValue(
      of({
        isSuccess: true as const,
        result: baseOrder,
      }),
    );
    recordOrderPayment = vi.fn().mockReturnValue(
      of({
        isSuccess: true as const,
        result: baseOrder,
      }),
    );
    mockFacade = {
      execute: vi.fn().mockReturnValue(
        of({
          isSuccess: true as const,
          result: { ...baseOrder, status: OrderStatus.Processing },
        }),
      ),
      meta: vi.fn().mockReturnValue({
        label: 'Accept',
        icon: 'pi pi-check',
        severity: 'info' as const,
        routeSegment: 'accept',
      }),
    };

    await TestBed.configureTestingModule({
      imports: [OrderDetailsPageComponent, NoopAnimationsModule],
      providers: [
        MessageService,
        { provide: IvConfirmDialogService, useValue: { confirm: vi.fn().mockReturnValue(of(true)) } },
        provideStore({}),
        provideState(ORDERS_LIST_FEATURE_KEY, ordersListReducer),
        provideState(ORDER_DETAILS_FEATURE_KEY, orderDetailsReducer),
        provideEffects(OrderDetailsEffects, OrderDetailsUrlEffects),
        { provide: OrdersApiService, useValue: { getOrder, recordOrderPayment } },
        { provide: OrderActionFacade, useValue: mockFacade },
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of(convertToParamMap(paramMap)),
            queryParamMap: EMPTY,
            snapshot: {
              paramMap: convertToParamMap(paramMap),
              queryParamMap: convertToParamMap({}),
            },
          },
        },
        {
          provide: Router,
          useValue: { navigate: vi.fn().mockResolvedValue(true) },
        },
      ],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(OrderDetailsPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  }

  beforeEach(async () => {
    await setup({ id: 'ord_1' });
  });

  it('loads order from route id', () => {
    expect(getOrder).toHaveBeenCalledWith('ord_1');
    expect(component.displayOrder()?.orderNumber).toBe('ORD-42');
    expect(component.loading()).toBe(false);
  });

  it('sets error when order id missing', async () => {
    await setup({});
    expect(component.error()).toContain('Missing order id.');
    expect(getOrder).not.toHaveBeenCalled();
  });

  it('changes tab via onTabChange', () => {
    component.onTabChange(OrderDetailsTab.LineItems);
    expect(component.activeTab()).toBe(OrderDetailsTab.LineItems);
  });

  it('falls back to the summary tab for unknown tab string', () => {
    component.onTabChange('unknown');
    expect(component.activeTab()).toBe(OrderDetailsTab.Summary);
  });

  it('availableActions includes requestRevision when Processing', async () => {
    getOrder.mockReturnValue(
      of({
        isSuccess: true as const,
        result: {
          ...baseOrder,
          status: OrderStatus.Processing,
        },
      }),
    );
    component.loadOrder();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(component.availableActions()).toContain('requestRevision');
    expect(component.availableActions()).toContain('complete');
    expect(component.availableActions()).toContain('cancel');
  });

  it('availableActions includes complete when Revision', async () => {
    getOrder.mockReturnValue(
      of({
        isSuccess: true as const,
        result: {
          ...baseOrder,
          status: OrderStatus.Revision,
        },
      }),
    );
    component.loadOrder();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(component.availableActions()).toContain('complete');
    expect(component.availableActions()).toContain('cancel');
    expect(component.availableActions()).toContain('accept');
  });

  it('does not allow recording returns when order is not Completed', async () => {
    getOrder.mockReturnValue(
      of({
        isSuccess: true as const,
        result: {
          ...baseOrder,
          status: OrderStatus.Processing,
        },
      }),
    );
    component.loadOrder();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(canReturnOrderItems(component.displayOrder()!)).toBe(false);
  });

  it('allows recording returns when order is Completed', async () => {
    getOrder.mockReturnValue(
      of({
        isSuccess: true as const,
        result: {
          ...baseOrder,
          status: OrderStatus.Completed,
        },
      }),
    );
    component.loadOrder();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(canReturnOrderItems(component.displayOrder()!)).toBe(true);
  });

  it('dispatches recordPayment and closes the dialog on success', async () => {
    recordOrderPayment.mockReturnValue(
      of({
        isSuccess: true as const,
        result: {
          ...baseOrder,
          status: OrderStatus.Completed,
          amountPaid: 20,
          paymentStatus: PaymentStatus.Paid,
        },
      }),
    );

    component.paymentDialogVisible.set(true);
    component.recordPayment({
      paidAmount: 20,
      paymentMethod: OrderPaymentMethod.Cash,
      paidAt: null,
    });
    fixture.detectChanges();
    await fixture.whenStable();

    expect(recordOrderPayment).toHaveBeenCalledWith('ord_1', {
      paidAmount: 20,
      paymentMethod: OrderPaymentMethod.Cash,
      paidAt: null,
    });
    expect(component.displayOrder()?.amountPaid).toBe(20);
    expect(component.paymentSaving()).toBe(false);
    expect(component.paymentDialogVisible()).toBe(false);
  });

  it('keeps the dialog open when recording the payment fails', async () => {
    recordOrderPayment.mockReturnValue(
      of({
        isSuccess: false as const,
        result: null,
        error: new Error('payment rejected'),
      }),
    );

    component.paymentDialogVisible.set(true);
    component.recordPayment({
      paidAmount: 20,
      paymentMethod: OrderPaymentMethod.Cash,
      paidAt: null,
    });
    fixture.detectChanges();
    await fixture.whenStable();

    expect(component.paymentDialogVisible()).toBe(true);
  });
});
