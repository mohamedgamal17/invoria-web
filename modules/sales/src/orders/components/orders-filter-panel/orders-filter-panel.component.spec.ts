import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { outputToObservable } from '@angular/core/rxjs-interop';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

import { OrderStatus } from '@invoria/sales/orders/models/order.entity';
import { PaymentStatus, PaymentType } from '@invoria/sales/orders/models/order-payment.enums';
import type { OrdersListFilters } from '@invoria/sales/orders/models/orders-list.filters';
import { OrdersFilterPanelComponent } from './orders-filter-panel.component';

describe('OrdersFilterPanelComponent', () => {
  let fixture: ComponentFixture<OrdersFilterPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrdersFilterPanelComponent, NoopAnimationsModule],
    }).compileComponents();

    fixture = TestBed.createComponent(OrdersFilterPanelComponent);
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('debounces filtersChange for order number input', async () => {
    vi.useFakeTimers();

    const emissions: Array<{ orderNumber: string }> = [];
    const sub = outputToObservable(fixture.componentInstance.filtersChange).subscribe((filters) =>
      emissions.push(filters),
    );

    fixture.componentInstance.onOrderNumberInput('x');
    fixture.componentInstance.onOrderNumberInput('xy');
    expect(emissions.length).toBe(0);

    await vi.advanceTimersByTimeAsync(700);
    expect(emissions.length).toBe(1);
    expect(emissions[0]?.orderNumber).toBe('xy');

    sub.unsubscribe();
  });

  it('emits filtersChange when status, payment status, or payment type select buttons are clicked', () => {
    const emissions: OrdersListFilters[] = [];
    const sub = outputToObservable(fixture.componentInstance.filtersChange).subscribe((filters) =>
      emissions.push(filters),
    );

    const statusGroup = fixture.nativeElement.querySelector(
      '[aria-label="Order status"]',
    ) as HTMLElement;
    const statusButtons = statusGroup.querySelectorAll('button') as NodeListOf<HTMLButtonElement>;
    const pendingButton = Array.from(statusButtons).find((button) =>
      button.textContent?.includes('Pending'),
    );
    pendingButton?.click();
    fixture.detectChanges();
    expect(emissions[0]?.status).toBe(OrderStatus.Pending);

    const paymentStatusGroup = fixture.nativeElement.querySelector(
      '[aria-label="Payment status"]',
    ) as HTMLElement;
    const paidButton = Array.from(paymentStatusGroup.querySelectorAll('button')).find(
      (button) => button.textContent?.trim() === 'Paid',
    );
    paidButton?.click();
    fixture.detectChanges();
    expect(emissions[1]?.paymentStatus).toBe(PaymentStatus.Paid);

    const paymentTypeGroup = fixture.nativeElement.querySelector(
      '[aria-label="Payment type"]',
    ) as HTMLElement;
    const debtButton = Array.from(paymentTypeGroup.querySelectorAll('button')).find(
      (button) => button.textContent?.trim() === 'Debt',
    );
    debtButton?.click();
    fixture.detectChanges();
    expect(emissions[2]?.paymentType).toBe(PaymentType.Debt);

    const allStatusButton = Array.from(statusButtons).find(
      (button) => button.textContent?.trim() === 'All',
    );
    allStatusButton?.click();
    fixture.detectChanges();
    expect(emissions[3]?.status).toBeNull();

    sub.unsubscribe();
  });

  it('renders all filter select buttons with the full-width segmented non-wrapping variant', () => {
    const selectButtons = Array.from(
      fixture.nativeElement.querySelectorAll('iv-select-button'),
    ) as HTMLElement[];

    expect(selectButtons.length).toBe(3);

    for (const selectButton of selectButtons) {
      expect(selectButton.getAttribute('data-iv-variant')).toBe('segmented');
      expect(selectButton.getAttribute('data-iv-full-width')).toBe('true');
      const innerGroup = selectButton.querySelector('.iv-select-button');
      expect(innerGroup?.classList.contains('iv-select-button--segmented')).toBe(true);
      expect(innerGroup?.classList.contains('iv-select-button--full-width')).toBe(true);
      expect(innerGroup?.classList.contains('iv-select-button--wrap')).toBe(false);
    }
  });

  it('excludes RevisionPending from order status options', () => {
    const statusGroup = fixture.nativeElement.querySelector(
      '[aria-label="Order status"]',
    ) as HTMLElement;
    const statusLabels = Array.from(statusGroup.querySelectorAll('button')).map((button) =>
      button.textContent?.trim(),
    );

    expect(
      fixture.componentInstance.statusOptions.some(
        (option) => option.value === OrderStatus.RevisionPending,
      ),
    ).toBe(false);
    expect(statusLabels.some((label) => label?.toLowerCase().includes('revision pending'))).toBe(
      false,
    );
  });

  it('groups order filters and payment filters into separate labeled sections', () => {
    const groups = Array.from(
      fixture.nativeElement.querySelectorAll('section[role="group"]'),
    ) as HTMLElement[];

    expect(groups.length).toBe(2);

    const [orderGroup, paymentGroup] = groups;
    const orderHeadingId = orderGroup?.getAttribute('aria-labelledby');
    const paymentHeadingId = paymentGroup?.getAttribute('aria-labelledby');

    expect(orderHeadingId).toBeTruthy();
    expect(paymentHeadingId).toBeTruthy();
    expect(orderGroup?.querySelector(`#${orderHeadingId}`)?.textContent?.trim()).toBe('Order');
    expect(paymentGroup?.querySelector(`#${paymentHeadingId}`)?.textContent?.trim()).toBe(
      'Payment',
    );

    expect(orderGroup?.querySelector('iv-text-input')).toBeTruthy();
    expect(orderGroup?.querySelector('[aria-label="Order status"]')).toBeTruthy();
    expect(paymentGroup?.querySelector('[aria-label="Payment type"]')).toBeTruthy();
    expect(paymentGroup?.querySelector('[aria-label="Payment status"]')).toBeTruthy();
    expect(paymentGroup?.classList.contains('border-t')).toBe(false);
    expect(paymentGroup?.classList.contains('lg:border-l')).toBe(false);
  });
});
