import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { Customer } from '@invoria/customers/models/customer.entity';
import { CustomerSummaryDrawerComponent } from './customer-summary-drawer.component';

describe('CustomerSummaryDrawerComponent', () => {
  let component: CustomerSummaryDrawerComponent;
  let fixture: ComponentFixture<CustomerSummaryDrawerComponent>;

  const fullCustomer: Customer = {
    id: 'cust_101',
    name: 'Cairo Modern Retail Co.',
    createdAt: '2026-01-15T09:00:00Z',
    createdBy: 'admin',
    lastModifiedAt: '2026-11-12T16:00:00Z',
    lastModifiedBy: 'manager',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomerSummaryDrawerComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomerSummaryDrawerComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('customer', fullCustomer);
    component.visible.set(true);
    fixture.detectChanges();
  });

  it('should render categorized identity and activity sections', () => {
    const identitySection = document.body.querySelector(
      '[data-testid="customer-summary-identity"]',
    ) as HTMLElement | null;
    const activitySection = document.body.querySelector(
      '[data-testid="customer-summary-activity"]',
    ) as HTMLElement | null;

    expect(identitySection?.textContent).toContain('Cairo Modern Retail Co.');
    expect(identitySection?.textContent).not.toContain('Customer ID');
    expect(activitySection?.textContent).toContain('by admin');
    expect(activitySection?.textContent).toContain('Last Updated');
    expect(activitySection?.textContent).toContain('by manager');
  });

  it('should hide Last Updated when lastModifiedAt is absent', () => {
    fixture.componentRef.setInput('customer', {
      id: 'cust_102',
      name: 'Minimal Co.',
      createdAt: '2026-03-20T14:00:00Z',
    } satisfies Customer);
    fixture.detectChanges();

    const activitySection = document.body.querySelector(
      '[data-testid="customer-summary-activity"]',
    ) as HTMLElement | null;

    expect(activitySection?.textContent).toContain('Created');
    expect(activitySection?.textContent).not.toContain('Last Updated');
  });

  it('should close the drawer on closeDrawer()', () => {
    component.closeDrawer();
    expect(component.visible()).toBe(false);
  });

  it('should close and emit viewFullDetails on onViewFullDetails()', () => {
    const viewSpy = vi.spyOn(component.viewFullDetails, 'emit');

    component.onViewFullDetails();

    expect(component.visible()).toBe(false);
    expect(viewSpy).toHaveBeenCalledWith(fullCustomer);
  });

  it('should close and emit editCustomer on onEditCustomer()', () => {
    const editSpy = vi.spyOn(component.editCustomer, 'emit');

    component.onEditCustomer();

    expect(component.visible()).toBe(false);
    expect(editSpy).toHaveBeenCalledWith(fullCustomer);
  });

  it('should not emit actions when customer is null', () => {
    fixture.componentRef.setInput('customer', null);
    fixture.detectChanges();

    const viewSpy = vi.spyOn(component.viewFullDetails, 'emit');
    const editSpy = vi.spyOn(component.editCustomer, 'emit');

    component.onViewFullDetails();
    component.onEditCustomer();

    expect(viewSpy).not.toHaveBeenCalled();
    expect(editSpy).not.toHaveBeenCalled();
  });
});
