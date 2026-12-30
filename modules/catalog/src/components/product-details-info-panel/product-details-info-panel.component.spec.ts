import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PackageCheck, PackageX, TriangleAlert } from 'lucide-angular';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { Product } from '@invoria/catalog/models/product.entity';
import { ProductDetailsInfoPanelComponent } from './product-details-info-panel.component';

describe('ProductDetailsInfoPanelComponent', () => {
  let component: ProductDetailsInfoPanelComponent;
  let fixture: ComponentFixture<ProductDetailsInfoPanelComponent>;

  const sampleProduct: Product = {
    id: 'prd_100',
    name: 'Ergonomic Office Chair Pro',
    price: 4500,
    stock: {
      actualQuantity: 28,
      reservedQuantity: 6,
    },
    createdAt: '2026-05-10T09:00:00Z',
    createdBy: 'admin',
    lastModifiedAt: '2026-10-12T15:30:00Z',
    lastModifiedBy: 'admin',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductDetailsInfoPanelComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductDetailsInfoPanelComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('product', sampleProduct);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should compute stock metrics and status for in-stock, fully reserved, and out-of-stock products', () => {
    expect(component.availableQuantity()).toBe(22);
    expect(component.stockTone()).toBe('success');
    expect(component.stockStatusLabel()).toBe('In stock');
    expect(component.availableStockIcon()).toBe(PackageCheck);

    fixture.componentRef.setInput('product', {
      ...sampleProduct,
      stock: { actualQuantity: 5, reservedQuantity: 5 },
    });
    fixture.detectChanges();
    expect(component.availableQuantity()).toBe(0);
    expect(component.stockTone()).toBe('warning');
    expect(component.stockStatusLabel()).toBe('Fully reserved');
    expect(component.availableStockIcon()).toBe(TriangleAlert);

    fixture.componentRef.setInput('product', {
      ...sampleProduct,
      stock: { actualQuantity: 0, reservedQuantity: 0 },
    });
    fixture.detectChanges();
    expect(component.availableQuantity()).toBe(0);
    expect(component.stockTone()).toBe('danger');
    expect(component.stockStatusLabel()).toBe('Out of stock');
    expect(component.availableStockIcon()).toBe(PackageX);
  });

  it('should render grouped Pricing and Inventory summary sections with formatted metrics', () => {
    const nativeElement = fixture.nativeElement as HTMLElement;
    const sectionHeadings = Array.from(nativeElement.querySelectorAll('section h3')).map(
      (heading) => heading.textContent?.trim(),
    );
    expect(sectionHeadings).toEqual(['Pricing', 'Inventory']);

    const sectionsGrid = nativeElement.querySelector(
      'section[aria-labelledby="product-pricing-heading"]',
    )?.parentElement;
    expect(sectionsGrid?.children.length).toBe(2);
    expect(sectionsGrid?.querySelector(':scope > iv-divider')).toBeNull();

    const pricingSummary = nativeElement.querySelector('[data-testid="pricing-summary"]');
    expect(pricingSummary?.textContent).toContain('Unit Price');
    expect(pricingSummary?.textContent).toContain(component.formattedPrice());

    const availableSummary = nativeElement.querySelector('[data-testid="inventory-available"]');
    const actualSummary = nativeElement.querySelector('[data-testid="inventory-actual"]');
    const reservedSummary = nativeElement.querySelector('[data-testid="inventory-reserved"]');

    expect(availableSummary?.textContent).toContain('22');
    expect(availableSummary?.querySelector('.text-success')).toBeTruthy();
    expect(actualSummary?.textContent).toContain('28');
    expect(reservedSummary?.textContent).toContain('6');
  });

  it('should format large inventory quantities and apply warning/danger classes', () => {
    fixture.componentRef.setInput('product', {
      ...sampleProduct,
      stock: { actualQuantity: 12500, reservedQuantity: 3420 },
    });
    fixture.detectChanges();
    expect(component.formattedAvailableQuantity()).toBe('9,080');
    expect(component.formattedActualQuantity()).toBe('12,500');
    expect(component.formattedReservedQuantity()).toBe('3,420');

    fixture.componentRef.setInput('product', {
      ...sampleProduct,
      stock: { actualQuantity: 5, reservedQuantity: 5 },
    });
    fixture.detectChanges();
    expect(component.availableValueClass()).toBe('text-warning');

    fixture.componentRef.setInput('product', {
      ...sampleProduct,
      stock: { actualQuantity: 0, reservedQuantity: 0 },
    });
    fixture.detectChanges();
    expect(component.availableValueClass()).toBe('text-danger');
  });

  it('should emit edit when the Edit button is clicked', () => {
    const editSpy = vi.spyOn(component.edit, 'emit');
    const editButton = fixture.nativeElement.querySelector('iv-button button') as HTMLButtonElement;
    expect(editButton).toBeTruthy();
    editButton.click();
    expect(editSpy).toHaveBeenCalledTimes(1);
  });
});
