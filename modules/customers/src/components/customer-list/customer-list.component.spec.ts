import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { Customer } from '@invoria/customers/models/customer.entity';
import { CustomerListComponent } from './customer-list.component';

describe('CustomerListComponent', () => {
  let component: CustomerListComponent;
  let fixture: ComponentFixture<CustomerListComponent>;

  const firstCustomer: Customer = {
    id: 'cust_1',
    name: 'Cairo Modern Retail Co.',
    createdAt: '2026-01-15T09:00:00Z',
    createdBy: 'system',
    lastModifiedAt: '2026-10-01T11:00:00Z',
    lastModifiedBy: 'admin',
  };

  const secondCustomer: Customer = {
    id: 'cust_2',
    name: 'Alexandria Hypermarket S.A.E',
    createdAt: '2026-03-20T14:00:00Z',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomerListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomerListComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('customers', [firstCustomer, secondCustomer]);
    fixture.componentRef.setInput('totalRecords', 2);
    fixture.componentRef.setInput('first', 0);
    fixture.componentRef.setInput('pageSize', 25);
    fixture.componentRef.setInput('isListLoading', false);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should open summary drawer and mark customer as selected when row is clicked', () => {
    const desktopRow = fixture.nativeElement.querySelector(
      'iv-table-body iv-table-row',
    ) as HTMLElement | null;

    desktopRow?.click();
    fixture.detectChanges();

    expect(component.isSummaryDrawerOpen()).toBe(true);
    expect(component.selectedCustomer()).toEqual(firstCustomer);
    expect(component.isCustomerSelected(firstCustomer)).toBe(true);
    expect(component.isCustomerSelected(secondCustomer)).toBe(false);
  });

  it('should open actions menu without opening summary drawer when trigger is clicked', () => {
    const triggerButton = fixture.nativeElement.querySelector(
      'iv-table-body iv-button button',
    ) as HTMLButtonElement | null;

    triggerButton?.click();
    fixture.detectChanges();

    expect(component.isSummaryDrawerOpen()).toBe(false);
    expect(component.activeMenuCustomer()).toEqual(firstCustomer);
    expect(component.isCustomerMenuOpen(firstCustomer)).toBe(true);
  });

  it('should emit viewCustomer and editCustomer from menu actions', () => {
    const viewSpy = vi.spyOn(component.viewCustomer, 'emit');
    const editSpy = vi.spyOn(component.editCustomer, 'emit');

    component.activeMenuCustomer.set(secondCustomer);
    component.onMenuViewDetails();
    component.onMenuEditCustomer();

    expect(viewSpy).toHaveBeenCalledWith(secondCustomer);
    expect(editSpy).toHaveBeenCalledWith(secondCustomer);
  });

  it('should emit viewCustomer and editCustomer from summary drawer actions', () => {
    const viewSpy = vi.spyOn(component.viewCustomer, 'emit');
    const editSpy = vi.spyOn(component.editCustomer, 'emit');

    component.onSummaryViewFullDetails(firstCustomer);
    component.onSummaryEditCustomer(firstCustomer);

    expect(viewSpy).toHaveBeenCalledWith(firstCustomer);
    expect(editSpy).toHaveBeenCalledWith(firstCustomer);
  });

  it('should clear activeMenuCustomer when menu closes', () => {
    component.activeMenuCustomer.set(firstCustomer);
    component.onActionsMenuClosed();
    expect(component.activeMenuCustomer()).toBeNull();
  });

  it('should emit pageChange when onPageChange maps IvPaginatorPageEvent', () => {
    const pageChangeSpy = vi.spyOn(component.pageChange, 'emit');

    component.onPageChange({ first: 25, rows: 25, page: 1, pageCount: 2, totalRecords: 50 });

    expect(pageChangeSpy).toHaveBeenCalledWith({
      first: 25,
      rows: 25,
      page: 1,
    });
  });

  it('should render embedded iv-table-filter inside the desktop iv-table card', () => {
    const embeddedFilter = (fixture.nativeElement as HTMLElement).querySelector(
      'iv-table iv-table-filter section',
    );
    expect(embeddedFilter).not.toBeNull();
    expect(embeddedFilter?.classList.contains('iv-table-filter--embedded')).toBe(true);
  });

  it('should debounce filtersChange and track activeFilterCount', async () => {
    vi.useFakeTimers();
    try {
      const filtersSpy = vi.spyOn(component.filtersChange, 'emit');

      component.onNameInput('cairo');
      fixture.detectChanges();
      expect(component.activeFilterCount()).toBe(1);
      expect(filtersSpy).not.toHaveBeenCalled();

      await vi.advanceTimersByTimeAsync(700);
      expect(filtersSpy).toHaveBeenCalledWith({ name: 'cairo' });
    } finally {
      vi.useRealTimers();
    }
  });

  it('should emit clearFilters when onClearFilters is called', () => {
    const clearSpy = vi.spyOn(component.clearFilters, 'emit');

    component.onClearFilters();

    expect(clearSpy).toHaveBeenCalledTimes(1);
  });
});
