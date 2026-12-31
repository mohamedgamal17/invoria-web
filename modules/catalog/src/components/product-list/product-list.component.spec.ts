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

  const secondProduct: Product = {
    ...mockProduct,
    id: 'prd_2',
    name: 'Product B',
  };

  it('should compute stock severity, tone, and label correctly', () => {
    expect(component.availableQuantity(mockProduct)).toBe(11);
    expect(component.getStockSeverity(mockProduct)).toBe('success');
    expect(component.getStockTone(mockProduct)).toBe('success');
    expect(component.stockStatusLabel(mockProduct)).toBe('In stock');

    const fullyReserved = { ...mockProduct, stock: { actualQuantity: 4, reservedQuantity: 4 } };
    expect(component.getStockSeverity(fullyReserved)).toBe('warn');
    expect(component.getStockTone(fullyReserved)).toBe('warning');
    expect(component.stockStatusLabel(fullyReserved)).toBe('Fully reserved');

    const outOfStock = { ...mockProduct, stock: { actualQuantity: 0, reservedQuantity: 0 } };
    expect(component.getStockSeverity(outOfStock)).toBe('danger');
    expect(component.getStockTone(outOfStock)).toBe('danger');
    expect(component.stockStatusLabel(outOfStock)).toBe('Out of stock');
  });

  it('should not render an available stock tooltip on mobile or desktop views', () => {
    const tooltipElements = fixture.nativeElement.querySelectorAll('[ivtooltip], [ivTooltip]');
    expect(tooltipElements.length).toBe(0);
    expect(fixture.nativeElement.innerHTML).not.toContain('Actual 15, Reserved 4, Available 11');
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

  it('should render compact actions trigger buttons with secondary ghost appearance in mobile and desktop views', () => {
    const actionButtons = Array.from(
      fixture.nativeElement.querySelectorAll('iv-button button.iv-btn'),
    ) as HTMLButtonElement[];
    const triggerButtons = actionButtons.filter((button) =>
      button.getAttribute('aria-label')?.startsWith('Actions for '),
    );
    expect(triggerButtons.length).toBe(2);
    for (const button of triggerButtons) {
      expect(button.classList.contains('iv-btn--secondary')).toBe(true);
      expect(button.classList.contains('iv-btn--ghost')).toBe(true);
    }
  });

  it('should open the summary drawer and mark the row selected when clicking a desktop row', () => {
    const tableRow = fixture.nativeElement.querySelector(
      'iv-table-body iv-table-row',
    ) as HTMLElement;
    tableRow.click();
    fixture.detectChanges();

    expect(component.isSummaryDrawerOpen()).toBe(true);
    expect(component.selectedProduct()).toEqual(mockProduct);
    expect(component.isProductSelected(mockProduct)).toBe(true);
    expect(tableRow.classList.contains('iv-table__row--selected')).toBe(true);
  });

  it('should open the summary drawer when clicking a mobile card', () => {
    const mobileCard = fixture.nativeElement.querySelector('iv-card[role="button"]') as HTMLElement;
    mobileCard.click();
    fixture.detectChanges();

    expect(component.isSummaryDrawerOpen()).toBe(true);
    expect(component.selectedProduct()).toEqual(mockProduct);
  });

  it('should open the summary drawer on Enter or Space keydown on a desktop row', () => {
    const tableRow = fixture.nativeElement.querySelector(
      'iv-table-body iv-table-row',
    ) as HTMLElement;
    tableRow.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    fixture.detectChanges();
    expect(component.isSummaryDrawerOpen()).toBe(true);

    component.isSummaryDrawerOpen.set(false);
    fixture.detectChanges();

    tableRow.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }));
    fixture.detectChanges();
    expect(component.isSummaryDrawerOpen()).toBe(true);
  });

  it('should open the actions menu without opening the drawer when clicking the desktop actions trigger', () => {
    const triggerButton = fixture.nativeElement.querySelector(
      'iv-table-body iv-button button.iv-btn',
    ) as HTMLButtonElement;

    triggerButton.click();
    fixture.detectChanges();

    expect(component.isActionsMenuOpen()).toBe(true);
    expect(component.activeMenuProduct()).toEqual(mockProduct);
    expect(component.isProductMenuOpen(mockProduct)).toBe(true);
    expect(component.isSummaryDrawerOpen()).toBe(false);

    // Clicking the same row trigger again closes the menu.
    triggerButton.click();
    fixture.detectChanges();
    expect(component.isActionsMenuOpen()).toBe(false);
  });

  it('should switch the active menu product when clicking another row trigger', () => {
    fixture.componentRef.setInput('products', [mockProduct, secondProduct]);
    fixture.componentRef.setInput('totalRecords', 2);
    fixture.detectChanges();

    const triggerButtons = Array.from(
      fixture.nativeElement.querySelectorAll('iv-table-body iv-button button.iv-btn'),
    ) as HTMLButtonElement[];
    expect(triggerButtons.length).toBe(2);

    triggerButtons[0].click();
    fixture.detectChanges();
    expect(component.activeMenuProduct()?.id).toBe('prd_1');

    triggerButtons[1].click();
    fixture.detectChanges();
    expect(component.isActionsMenuOpen()).toBe(true);
    expect(component.activeMenuProduct()?.id).toBe('prd_2');
  });

  it('should not open the summary drawer on Enter or Space keydown on the actions trigger', () => {
    const triggerButton = fixture.nativeElement.querySelector(
      'iv-table-body iv-button button.iv-btn',
    ) as HTMLButtonElement;

    triggerButton.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    fixture.detectChanges();
    expect(component.isSummaryDrawerOpen()).toBe(false);

    triggerButton.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }));
    fixture.detectChanges();
    expect(component.isSummaryDrawerOpen()).toBe(false);
  });

  it('should emit viewProduct when selecting View details from the actions menu', () => {
    const viewSpy = vi.spyOn(component.viewProduct, 'emit');
    component.activeMenuProduct.set(mockProduct);
    component.onMenuViewDetails();

    expect(viewSpy).toHaveBeenCalledWith(mockProduct);
  });

  it('should emit editProduct when selecting Edit product from the actions menu', () => {
    const editSpy = vi.spyOn(component.editProduct, 'emit');
    component.activeMenuProduct.set(mockProduct);
    component.onMenuEditProduct();

    expect(editSpy).toHaveBeenCalledWith(mockProduct);
  });

  it('should clear activeMenuProduct when the actions menu closes', () => {
    component.activeMenuProduct.set(mockProduct);
    component.onActionsMenuClosed();

    expect(component.activeMenuProduct()).toBeNull();
  });

  it('should emit viewProduct when summary drawer requests full details', () => {
    const viewSpy = vi.spyOn(component.viewProduct, 'emit');
    component.onSummaryViewFullDetails(mockProduct);

    expect(viewSpy).toHaveBeenCalledWith(mockProduct);
  });

  it('should emit editProduct when summary drawer requests edit', () => {
    const editSpy = vi.spyOn(component.editProduct, 'emit');
    component.onSummaryEditProduct(mockProduct);

    expect(editSpy).toHaveBeenCalledWith(mockProduct);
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
    const filtersSpy = vi.spyOn(component.filtersChange, 'emit');

    component.onNameInput('widget');
    fixture.detectChanges();
    expect(component.activeFilterCount()).toBe(1);
    expect(filtersSpy).not.toHaveBeenCalled();

    await vi.advanceTimersByTimeAsync(700);
    expect(filtersSpy).toHaveBeenCalledWith({ name: 'widget' });
  });
});
