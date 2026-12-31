import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { Product } from '@invoria/catalog/models/product.entity';
import { ProductSummaryDrawerComponent } from './product-summary-drawer.component';

describe('ProductSummaryDrawerComponent', () => {
  let component: ProductSummaryDrawerComponent;
  let fixture: ComponentFixture<ProductSummaryDrawerComponent>;

  const mockProduct: Product = {
    id: 'prd_101',
    name: 'Wireless Ergonomic Mouse',
    price: 500,
    stock: {
      actualQuantity: 20,
      reservedQuantity: 5,
    },
    createdAt: '2026-03-01T10:00:00Z',
    createdBy: 'admin',
    lastModifiedAt: '2026-10-15T11:30:00Z',
    lastModifiedBy: 'editor',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductSummaryDrawerComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductSummaryDrawerComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('product', mockProduct);
    fixture.componentRef.setInput('visible', true);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render grouped pricing, inventory, and activity sections when open', () => {
    const pricingElement = document.body.querySelector('[data-testid="summary-pricing"]');
    const inventoryElement = document.body.querySelector('[data-testid="summary-inventory"]');

    expect(pricingElement).toBeTruthy();
    expect(inventoryElement).toBeTruthy();
    expect(document.body.querySelector('[data-testid="summary-activity"]')).toBeTruthy();
    expect(document.body.textContent).toContain('Wireless Ergonomic Mouse');
    expect(document.body.textContent).toContain('ID: prd_101');
    expect(pricingElement?.textContent).not.toContain('On-hand Value');
    expect(pricingElement?.textContent).not.toContain('Available Value');
    expect(inventoryElement?.querySelector('iv-progress-bar')).toBeNull();
    expect(inventoryElement?.textContent).not.toContain('of stock available to sell');
  });

  it('should compute stock metrics for in-stock, reserved, and out-of-stock states', () => {
    expect(component.availableQuantity()).toBe(15);
    expect(component.stockTone()).toBe('success');
    expect(component.stockStatusLabel()).toBe('In stock');
    expect(component.availableValueClass()).toBe('text-success');

    fixture.componentRef.setInput('product', {
      ...mockProduct,
      stock: { actualQuantity: 4, reservedQuantity: 4 },
    });
    fixture.detectChanges();

    expect(component.availableQuantity()).toBe(0);
    expect(component.stockTone()).toBe('warning');
    expect(component.stockStatusLabel()).toBe('Fully reserved');
    expect(component.availableValueClass()).toBe('text-warning');

    fixture.componentRef.setInput('product', {
      ...mockProduct,
      stock: { actualQuantity: 0, reservedQuantity: 0 },
    });
    fixture.detectChanges();

    expect(component.availableQuantity()).toBe(0);
    expect(component.stockTone()).toBe('danger');
    expect(component.stockStatusLabel()).toBe('Out of stock');
    expect(component.availableValueClass()).toBe('text-danger');
  });

  it('should emit viewFullDetails and close the drawer', () => {
    const viewSpy = vi.spyOn(component.viewFullDetails, 'emit');
    component.onViewFullDetails();

    expect(viewSpy).toHaveBeenCalledWith(mockProduct);
    expect(component.visible()).toBe(false);
  });

  it('should emit editProduct and close the drawer', () => {
    const editSpy = vi.spyOn(component.editProduct, 'emit');
    component.onEditProduct();

    expect(editSpy).toHaveBeenCalledWith(mockProduct);
    expect(component.visible()).toBe(false);
  });

  it('should render Edit and View Full Details buttons in the drawer footer', () => {
    const buttons = Array.from(document.body.querySelectorAll('iv-drawer-footer button'));
    const labels = buttons.map((button) => button.textContent?.trim());
    expect(labels).toContain('Edit');
    expect(labels).toContain('View Full Details');
  });

  it('should hide optional metadata cleanly when omitted', () => {
    fixture.componentRef.setInput('product', {
      id: 'prd_minimal',
      name: 'Minimal Product',
      price: 120,
      stock: { actualQuantity: 10, reservedQuantity: 0 },
      createdAt: '2026-06-01T08:00:00Z',
    });
    fixture.detectChanges();

    const activityText =
      document.body.querySelector('[data-testid="summary-activity"]')?.textContent ?? '';
    expect(activityText).toContain('Created');
    expect(activityText).not.toContain('Last Updated');
    expect(activityText).not.toContain('by admin');
  });
});
