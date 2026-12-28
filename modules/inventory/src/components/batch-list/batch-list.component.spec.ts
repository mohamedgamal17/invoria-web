import { ComponentFixture, TestBed } from '@angular/core/testing';
import { formatCurrency } from '@invoria/utils';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { BatchState, type Batch } from '../../models/batch.entity';
import { BatchListComponent } from './batch-list.component';

describe('BatchListComponent', () => {
  let component: BatchListComponent;
  let fixture: ComponentFixture<BatchListComponent>;

  const mockBatch: Batch = {
    id: 'bat_1',
    createdAt: new Date().toISOString(),
    productId: 'prd_1',
    quantity: 20,
    reservedQuantity: 5,
    state: BatchState.Active,
    purchasePrice: 15,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BatchListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BatchListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit edit event via output', () => {
    const editSpy = vi.spyOn(component.edit, 'emit');
    component.edit.emit(mockBatch);
    expect(editSpy).toHaveBeenCalledWith(mockBatch);
  });

  it('should emit page change via output', () => {
    const pageSpy = vi.spyOn(component.onPageChange, 'emit');
    const event = { first: 5, rows: 5 };
    component.onPageChange.emit(event);
    expect(pageSpy).toHaveBeenCalledWith(event);
  });

  it('should compute available quantity from quantity and reservedQuantity', () => {
    expect(component.getAvailableQuantity(mockBatch)).toBe(15);
    expect(component.getAvailableQuantity({ ...mockBatch, quantity: 2, reservedQuantity: 5 })).toBe(
      0,
    );
  });

  it('should compute availability percent safely', () => {
    expect(component.getAvailabilityPercent(mockBatch)).toBe(75);
    expect(
      component.getAvailabilityPercent({ ...mockBatch, quantity: 0, reservedQuantity: 0 }),
    ).toBe(0);
    expect(
      component.getAvailabilityPercent({ ...mockBatch, quantity: 20, reservedQuantity: 20 }),
    ).toBe(0);
  });

  it('should return correct availability progress bar tone', () => {
    expect(component.getAvailabilityTone(mockBatch)).toBe('success');
    expect(
      component.getAvailabilityTone({ ...mockBatch, quantity: 20, reservedQuantity: 17 }),
    ).toBe('warning');
    expect(
      component.getAvailabilityTone({ ...mockBatch, quantity: 20, reservedQuantity: 20 }),
    ).toBe('danger');
    expect(component.getAvailabilityTone({ ...mockBatch, state: BatchState.Disabled })).toBe(
      'danger',
    );
  });

  it('should return correct tag tone for batch states', () => {
    expect(component.getTagTone(BatchState.Active)).toBe('success');
    expect(component.getTagTone(BatchState.Depleted)).toBe('neutral');
    expect(component.getTagTone(BatchState.Disabled)).toBe('danger');
  });

  it('should format purchase price using shared formatCurrency helper', () => {
    expect(component.formatPrice(mockBatch.purchasePrice)).toBe(
      formatCurrency(mockBatch.purchasePrice, component.currencyCode()),
    );
  });
});
