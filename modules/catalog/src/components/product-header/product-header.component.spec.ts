import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ProductHeaderComponent } from './product-header.component';

describe('ProductHeaderComponent', () => {
  let component: ProductHeaderComponent;
  let fixture: ComponentFixture<ProductHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductHeaderComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit create via output', () => {
    const createSpy = vi.spyOn(component.create, 'emit');
    component.create.emit();
    expect(createSpy).toHaveBeenCalled();
  });

  it('should emit create when Create Product button is clicked', () => {
    const createSpy = vi.spyOn(component.create, 'emit');
    const actionButton = fixture.nativeElement.querySelector('iv-button button') as HTMLButtonElement;
    expect(actionButton).toBeTruthy();
    actionButton.click();
    expect(createSpy).toHaveBeenCalledTimes(1);
  });
});
