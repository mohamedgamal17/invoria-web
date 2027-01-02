import { describe, it, expect, vi, beforeEach } from 'vitest';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { OrderListComponent } from './order-list.component';
import type { UiOrder } from '@invoria/sales/orders/models/order-ui.model';
import { OrderStatus } from '@invoria/sales/orders/models/order.entity';

describe('OrderListComponent', () => {
  let component: OrderListComponent;
  let fixture: ComponentFixture<OrderListComponent>;

  const mockOrders: UiOrder[] = [
    {
      id: '1',
      orderNumber: 'ORD-001',
      customerName: 'Customer 1',
      netOfTotalOrderAmount: 100,
      returnsTotal: 0,
      status: OrderStatus.Pending,
      orderDate: new Date().toISOString(),
      items: [],
      returnItems: [],
      orderAllocated: false,
      createdAt: new Date().toISOString(),
      createdBy: 'system',
      lastModifiedAt: new Date().toISOString(),
      lastModifiedBy: 'system',
    },
    {
      id: '2',
      orderNumber: 'ORD-002',
      customerName: 'Customer 2',
      netOfTotalOrderAmount: 200,
      returnsTotal: 0,
      status: OrderStatus.Processing,
      orderDate: new Date().toISOString(),
      items: [],
      returnItems: [],
      orderAllocated: false,
      createdAt: new Date().toISOString(),
      createdBy: 'system',
      lastModifiedAt: new Date().toISOString(),
      lastModifiedBy: 'system',
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(OrderListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not define component-scoped styles', () => {
    const componentDef = (OrderListComponent as any).ɵcmp;
    expect(componentDef.styles?.length ?? 0).toBe(0);
  });

  it('should return correct order status severity', () => {
    expect(component.getOrderStatusSeverity(OrderStatus.Completed)).toBe('success');
    expect(component.getOrderStatusSeverity(OrderStatus.Processing)).toBe('info');
    expect(component.getOrderStatusSeverity(OrderStatus.Revision)).toBe('warn');
    expect(component.getOrderStatusSeverity(OrderStatus.RevisionPending)).toBe('warn');
    expect(component.getOrderStatusSeverity(OrderStatus.Pending)).toBe('secondary');
    expect(component.getOrderStatusSeverity(OrderStatus.Cancelled)).toBe('danger');
  });

  it('should emit view when view output is emitted', () => {
    const emitSpy = vi.spyOn(component.view, 'emit');
    component.view.emit(mockOrders[0]);
    expect(emitSpy).toHaveBeenCalledWith(mockOrders[0]);
  });

  it('should emit delete event via output', () => {
    const emitSpy = vi.spyOn(component.delete, 'emit');
    component.delete.emit(mockOrders[0]);
    expect(emitSpy).toHaveBeenCalledWith(mockOrders[0]);
  });

  it('should emit pageChange via output', () => {
    const emitSpy = vi.spyOn(component.pageChange, 'emit');
    const pageEvent = { first: 10, rows: 10, page: 1, pageCount: 5 };
    component.pageChange.emit(pageEvent as any);
    expect(emitSpy).toHaveBeenCalledWith(pageEvent);
  });

  it('should render embedded orders filter panel and re-emit filtersChange', () => {
    const emitSpy = vi.spyOn(component.filtersChange, 'emit');
    const desktopFilter = fixture.nativeElement.querySelector(
      '[aria-label="Order status"]',
    ) as HTMLElement | null;
    expect(desktopFilter).toBeTruthy();

    const completedButton = Array.from(desktopFilter?.querySelectorAll('button') ?? []).find(
      (button) => button.textContent?.trim() === 'Completed',
    );
    completedButton?.click();
    fixture.detectChanges();

    expect(emitSpy).toHaveBeenCalledWith({
      orderNumber: '',
      status: OrderStatus.Completed,
      paymentStatus: null,
      paymentType: null,
    });
  });

  it('should hide filter panels when showFilters is false', () => {
    fixture.componentRef.setInput('showFilters', false);
    fixture.detectChanges();

    const filterPanel = fixture.nativeElement.querySelector('app-orders-filter-panel');
    expect(filterPanel).toBeNull();
  });

  it('should render an order icon badge in each desktop table row', () => {
    fixture.componentRef.setInput('orders', mockOrders);
    fixture.detectChanges();

    const desktopBadges = fixture.nativeElement.querySelectorAll(
      'iv-table-body .h-8.w-8[aria-hidden="true"]',
    ) as NodeListOf<HTMLElement>;
    expect(desktopBadges.length).toBe(mockOrders.length);
  });

  it('should render icon and action skeletons in desktop loading rows', () => {
    fixture.componentRef.setInput('loading', true);
    fixture.componentRef.setInput('pageSize', 3);
    fixture.detectChanges();

    const iconSkeletons = fixture.nativeElement.querySelectorAll(
      'iv-table-body iv-skeleton[width="2rem"][height="2rem"]',
    ) as NodeListOf<HTMLElement>;
    expect(iconSkeletons.length).toBe(6);
  });

  it('should render an actions dropdown trigger in each desktop table row', () => {
    fixture.componentRef.setInput('orders', mockOrders);
    fixture.detectChanges();

    const triggers = fixture.nativeElement.querySelectorAll(
      'iv-table-body [aria-haspopup="menu"]',
    ) as NodeListOf<HTMLElement>;
    expect(triggers.length).toBe(mockOrders.length);
  });

  it('should open actions menu for clicked order and emit view on View details', () => {
    const viewSpy = vi.spyOn(component.view, 'emit');
    fixture.componentRef.setInput('orders', mockOrders);
    fixture.detectChanges();

    const trigger = fixture.nativeElement.querySelector(
      'iv-table-body [aria-haspopup="menu"]',
    ) as HTMLElement;
    trigger.click();
    fixture.detectChanges();

    expect(component.activeMenuOrder()).toEqual(mockOrders[0]);
    expect(component.isActionsMenuOpen()).toBe(true);

    component.onMenuViewDetails();
    expect(viewSpy).toHaveBeenCalledWith(mockOrders[0]);
  });

  it('should allow deleting only pending orders when showDelete is true', () => {
    const deleteSpy = vi.spyOn(component.delete, 'emit');
    fixture.componentRef.setInput('orders', mockOrders);
    fixture.componentRef.setInput('showDelete', true);
    fixture.detectChanges();

    expect(component.canDeleteOrder(mockOrders[0])).toBe(true);
    expect(component.canDeleteOrder(mockOrders[1])).toBe(false);

    component.activeMenuOrder.set(mockOrders[0]);
    component.onMenuDeleteOrder();
    expect(deleteSpy).toHaveBeenCalledWith(mockOrders[0]);

    deleteSpy.mockClear();
    component.activeMenuOrder.set(mockOrders[1]);
    component.onMenuDeleteOrder();
    expect(deleteSpy).not.toHaveBeenCalled();
  });

  it('should allow editing only pending and revision orders', () => {
    const editSpy = vi.spyOn(component.edit, 'emit');
    const pendingOrder: UiOrder = { ...mockOrders[0], status: OrderStatus.Pending };
    const revisionOrder: UiOrder = { ...mockOrders[0], status: OrderStatus.Revision };
    const processingOrder: UiOrder = { ...mockOrders[0], status: OrderStatus.Processing };
    const completedOrder: UiOrder = { ...mockOrders[0], status: OrderStatus.Completed };
    const cancelledOrder: UiOrder = { ...mockOrders[0], status: OrderStatus.Cancelled };
    const revisionPendingOrder: UiOrder = {
      ...mockOrders[0],
      status: OrderStatus.RevisionPending,
    };

    expect(component.canEditOrder(pendingOrder)).toBe(true);
    expect(component.canEditOrder(revisionOrder)).toBe(true);
    expect(component.canEditOrder(processingOrder)).toBe(false);
    expect(component.canEditOrder(completedOrder)).toBe(false);
    expect(component.canEditOrder(cancelledOrder)).toBe(false);
    expect(component.canEditOrder(revisionPendingOrder)).toBe(false);

    component.activeMenuOrder.set(pendingOrder);
    component.onMenuEditOrder();
    expect(editSpy).toHaveBeenCalledWith(pendingOrder);

    editSpy.mockClear();
    component.activeMenuOrder.set(revisionOrder);
    component.onMenuEditOrder();
    expect(editSpy).toHaveBeenCalledWith(revisionOrder);

    editSpy.mockClear();
    component.activeMenuOrder.set(processingOrder);
    component.onMenuEditOrder();
    expect(editSpy).not.toHaveBeenCalled();
  });
});
