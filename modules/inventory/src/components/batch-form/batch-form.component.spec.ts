import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { BatchState, type Batch } from '../../models/batch.entity';
import { BatchFormComponent } from './batch-form.component';

describe('BatchFormComponent', () => {
  let component: BatchFormComponent;
  let fixture: ComponentFixture<BatchFormComponent>;

  const mockBatch: Batch = {
    id: 'bat_1',
    createdAt: new Date().toISOString(),
    productId: 'prd_1',
    quantity: 10,
    reservedQuantity: 3,
    state: BatchState.Active,
    purchasePrice: 20,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BatchFormComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(BatchFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should derive create vs edit mode accurately from batch input', () => {
    expect(component.isEditMode()).toBe(false);
    expect(component.submitLabel()).toBe('Create Batch');
    expect(component.minQuantity()).toBe(1);

    fixture.componentRef.setInput('batch', mockBatch);
    fixture.detectChanges();

    expect(component.isEditMode()).toBe(true);
    expect(component.submitLabel()).toBe('Save Changes');
    expect(component.minQuantity()).toBe(0);
  });

  it('should emit form payload in create mode on submit', () => {
    const saveSpy = vi.spyOn(component.save, 'emit');
    component.batchForm.patchValue({ quantity: 8, purchasePrice: 14.5 });

    component.submit();

    expect(saveSpy).toHaveBeenCalledWith({
      quantity: 8,
      purchasePrice: 14.5,
    });
  });

  it('should prefill values and emit form payload with purchasePrice in edit mode', () => {
    const saveSpy = vi.spyOn(component.save, 'emit');

    fixture.componentRef.setInput('batch', mockBatch);
    fixture.detectChanges();
    expect(component.batchForm.value.quantity).toBe(10);
    expect(component.batchForm.value.purchasePrice).toBe(20);
    expect(component.batchForm.controls.purchasePrice.enabled).toBe(true);

    component.batchForm.patchValue({ quantity: 11, purchasePrice: 21.5 });
    component.submit();

    expect(saveSpy).toHaveBeenCalledWith({
      quantity: 11,
      purchasePrice: 21.5,
    });
  });

  it('should enforce min quantity as 1 in create mode and 0 in edit mode', () => {
    component.batchForm.patchValue({ quantity: 0 });
    component.batchForm.controls.quantity.markAsTouched();
    fixture.detectChanges();
    expect(component.batchForm.controls.quantity.invalid).toBe(true);

    fixture.componentRef.setInput('batch', mockBatch);
    fixture.detectChanges();
    component.batchForm.patchValue({ quantity: 0 });
    component.batchForm.controls.quantity.markAsTouched();
    fixture.detectChanges();
    expect(component.batchForm.controls.quantity.valid).toBe(true);
  });

  it('should mark controls touched and block emit when submitting invalid form', () => {
    const saveSpy = vi.spyOn(component.save, 'emit');
    component.batchForm.patchValue({ quantity: 0, purchasePrice: 0 });

    component.submit();
    fixture.detectChanges();

    const hostElement = fixture.nativeElement as HTMLElement;
    const formErrors = Array.from(hostElement.querySelectorAll('iv-input-error')).map((element) =>
      element.textContent?.trim(),
    );

    expect(saveSpy).not.toHaveBeenCalled();
    expect(component.batchForm.controls.quantity.touched).toBe(true);
    expect(component.batchForm.controls.purchasePrice.touched).toBe(true);
    expect(hostElement.querySelector('iv-alert')).toBeNull();
    expect(formErrors).toEqual([
      'Quantity must be at least 1.',
      'Price must be greater than zero.',
    ]);
  });

  it('should emit cancel via output', () => {
    const cancelSpy = vi.spyOn(component.cancel, 'emit');
    component.cancel.emit();
    expect(cancelSpy).toHaveBeenCalled();
  });

  it('should keep controls disabled when batch changes while loading', () => {
    fixture.componentRef.setInput('loading', true);
    fixture.detectChanges();

    expect(component.batchForm.controls.quantity.disabled).toBe(true);
    expect(component.batchForm.controls.purchasePrice.disabled).toBe(true);

    fixture.componentRef.setInput('batch', mockBatch);
    fixture.detectChanges();

    expect(component.batchForm.controls.quantity.disabled).toBe(true);
    expect(component.batchForm.controls.purchasePrice.disabled).toBe(true);
  });

  it('should update estimatedTotalCost reactively on batch change and user input', () => {
    expect(component.estimatedTotalCost()).toBe(1);

    fixture.componentRef.setInput('batch', mockBatch);
    fixture.detectChanges();
    expect(component.estimatedTotalCost()).toBe(200);

    component.batchForm.patchValue({ quantity: 5, purchasePrice: 12.5 });
    expect(component.estimatedTotalCost()).toBe(62.5);
  });
});
