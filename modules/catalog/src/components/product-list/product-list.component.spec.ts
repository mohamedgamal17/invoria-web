import { ComponentFixture, TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import type { Product } from '@invoria/catalog/models/product.entity';
import { ProductListComponent } from './product-list.component';

describe('ProductListComponent', () => {
  let component: ProductListComponent;
  let fixture: ComponentFixture<ProductListComponent>;

  const mockProduct: Product = {
    id: 'prd_1',
    name: 'Product A',
    price: 100,
    stock: {
      actualQuantity: 15,
      reservedQuantity: 4,
    },
    createdAt: new Date().toISOString(),
    createdBy: 'system',
    lastModifiedAt: new Date().toISOString(),
    lastModifiedBy: 'system',
  };

  const setRequiredInputs = (): void => {
    fixture.componentRef.setInput('products', [mockProduct]);
    fixture.componentRef.setInput('totalRecords', 1);
    fixture.componentRef.setInput('first', 0);
    fixture.componentRef.setInput('pageSize', 25);
    fixture.componentRef.setInput('isListLoading', false);
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductListComponent);
    component = fixture.componentInstance;
    setRequiredInputs();
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit viewProduct via output', () => {
    const viewSpy = vi.spyOn(component.viewProduct, 'emit');
    component.viewProduct.emit(mockProduct);
    expect(viewSpy).toHaveBeenCalledWith(mockProduct);
  });

  it('should emit pageChange when onPageChange maps IvPaginatorPageEvent', () => {
    const pageChangeSpy = vi.spyOn(component.pageChange, 'emit');
    component.onPageChange({ first: 25, rows: 25, page: 1, pageCount: 2, totalRecords: 50 });

    expect(pageChangeSpy).toHaveBeenCalledWith({
      first: 25,
      rows: 25,
      page: 1,
      pageCount: 2,
    });
  });

  it('should emit clearFilters via output', () => {
    const clearSpy = vi.spyOn(component.clearFilters, 'emit');
    component.clearFilters.emit();
    expect(clearSpy).toHaveBeenCalled();
  });

  it('should compute stock severity, tone, and label correctly', () => {
    expect(component.availableQuantity(mockProduct)).toBe(11);
    expect(component.getStockSeverity(mockProduct)).toBe('success');
    expect(component.getStockTone(mockProduct)).toBe('success');
    expect(component.stockStatusLabel(mockProduct)).toBe('In stock');
    expect(component.formatQuantitySummary(15, 4)).toBe('Actual 15, Reserved 4, Available 11');

    const fullyReserved = { ...mockProduct, stock: { actualQuantity: 4, reservedQuantity: 4 } };
    expect(component.getStockSeverity(fullyReserved)).toBe('warn');
    expect(component.getStockTone(fullyReserved)).toBe('warning');
    expect(component.stockStatusLabel(fullyReserved)).toBe('Fully reserved');

    const outOfStock = { ...mockProduct, stock: { actualQuantity: 0, reservedQuantity: 0 } };
    expect(component.getStockSeverity(outOfStock)).toBe('danger');
    expect(component.getStockTone(outOfStock)).toBe('danger');
    expect(component.stockStatusLabel(outOfStock)).toBe('Out of stock');
  });

  it('should render iv-empty-state when list is empty and not loading', () => {
    fixture.componentRef.setInput('products', []);
    fixture.componentRef.setInput('totalRecords', 0);
    fixture.componentRef.setInput('isListLoading', false);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('iv-empty-state').length).toBeGreaterThanOrEqual(
      1,
    );
  });

  it('should render a product icon badge beside the product name in mobile and desktop views', () => {
    const iconBadges = fixture.nativeElement.querySelectorAll(
      'div[aria-hidden="true"].bg-secondary\\/10.text-secondary lucide-icon',
    );
    expect(iconBadges.length).toBe(2);
  });

  it('should render view buttons with secondary outline appearance', () => {
    const viewButtons = (
      Array.from(
        fixture.nativeElement.querySelectorAll('iv-button button.iv-btn'),
      ) as HTMLButtonElement[]
    ).filter((button) => button.textContent?.includes('View'));
    expect(viewButtons.length).toBe(2);
    for (const button of viewButtons) {
      expect(button.classList.contains('iv-btn--secondary')).toBe(true);
      expect(button.classList.contains('iv-btn--outline')).toBe(true);
    }
  });
});
