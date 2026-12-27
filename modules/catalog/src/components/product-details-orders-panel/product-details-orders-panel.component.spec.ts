import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { OrderStatus } from '@invoria/sales';
import {
  EMPTY_PRODUCT_ORDERS_AGGREGATE,
  type ProductOrderRowSummary,
  type ProductOrdersAggregateSummary,
} from '@invoria/catalog/models/product-order-summary';
import { ProductDetailsOrdersPanelComponent } from './product-details-orders-panel.component';

describe('ProductDetailsOrdersPanelComponent', () => {
  let component: ProductDetailsOrdersPanelComponent;
  let fixture: ComponentFixture<ProductDetailsOrdersPanelComponent>;

  const sampleRow: ProductOrderRowSummary = {
    orderId: 'ord_1',
    orderNumber: 'ORD-2026-0089',
    orderStatusLabel: 'Completed',
    orderStatus: OrderStatus.Completed,
    productLineSubtotal: 18000,
    productReturnSubtotal: 0,
    productNetSubtotal: 18000,
    orderTotal: 24000,
    orderReturnSubtotal: 0,
    orderNetAfterReturns: 24000,
  };

  const sampleAggregate: ProductOrdersAggregateSummary = {
    orderCount: 1,
    productLineSubtotalTotal: 18000,
    productReturnSubtotalTotal: 0,
    productNetSubtotalTotal: 18000,
    orderTotalSum: 24000,
    orderReturnSubtotalSum: 0,
    orderNetAfterReturnsSum: 24000,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductDetailsOrdersPanelComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductDetailsOrdersPanelComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('rows', [sampleRow]);
    fixture.componentRef.setInput('aggregate', sampleAggregate);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should map order status to tag tone', () => {
    expect(component.statusTone(OrderStatus.Completed)).toBe('success');
  });

  it('should emit reload when refresh button is clicked', () => {
    const reloadSpy = vi.spyOn(component.reload, 'emit');
    const refreshButton = fixture.nativeElement.querySelector('iv-button button') as HTMLButtonElement;
    refreshButton.click();
    expect(reloadSpy).toHaveBeenCalledTimes(1);
  });

  it('should render empty state when rows are empty', () => {
    fixture.componentRef.setInput('rows', []);
    fixture.componentRef.setInput('aggregate', EMPTY_PRODUCT_ORDERS_AGGREGATE);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('iv-empty-state')).toBeTruthy();
  });

  it('should render skeleton stat cards while loading', () => {
    fixture.componentRef.setInput('loading', true);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('iv-stat-card').length).toBe(6);
    expect(fixture.nativeElement.querySelector('iv-table')).toBeNull();
  });
});
