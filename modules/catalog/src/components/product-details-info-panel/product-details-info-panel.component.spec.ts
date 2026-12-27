import { ComponentFixture, TestBed } from '@angular/core/testing';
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

    fixture.componentRef.setInput('product', {
      ...sampleProduct,
      stock: { actualQuantity: 5, reservedQuantity: 5 },
    });
    fixture.detectChanges();
    expect(component.availableQuantity()).toBe(0);
    expect(component.stockTone()).toBe('warning');
    expect(component.stockStatusLabel()).toBe('Fully reserved');

    fixture.componentRef.setInput('product', {
      ...sampleProduct,
      stock: { actualQuantity: 0, reservedQuantity: 0 },
    });
    fixture.detectChanges();
    expect(component.availableQuantity()).toBe(0);
    expect(component.stockTone()).toBe('danger');
    expect(component.stockStatusLabel()).toBe('Out of stock');
  });

  it('should emit edit when the Edit button is clicked', () => {
    const editSpy = vi.spyOn(component.edit, 'emit');
    const editButton = fixture.nativeElement.querySelector('iv-button button') as HTMLButtonElement;
    expect(editButton).toBeTruthy();
    editButton.click();
    expect(editSpy).toHaveBeenCalledTimes(1);
  });
});
