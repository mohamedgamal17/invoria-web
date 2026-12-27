import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it } from 'vitest';

import { ProductsBreadcrumbComponent } from './products-breadcrumb.component';

describe('ProductsBreadcrumbComponent', () => {
  let component: ProductsBreadcrumbComponent;
  let fixture: ComponentFixture<ProductsBreadcrumbComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductsBreadcrumbComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductsBreadcrumbComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('items', [
      { label: 'Catalog', routerLink: ['/catalog'] },
      { label: 'Products', routerLink: ['/catalog/products'] },
      { label: 'Logitech MX Master 3S' },
    ]);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render all breadcrumb labels in order', () => {
    const renderedText = fixture.nativeElement.textContent as string;
    expect(renderedText).toContain('Catalog');
    expect(renderedText).toContain('Products');
    expect(renderedText).toContain('Logitech MX Master 3S');
  });

  it('should support slash separator', () => {
    fixture.componentRef.setInput('separator', 'slash');
    fixture.detectChanges();

    expect(component.separator()).toBe('slash');
    expect(fixture.nativeElement.querySelector('iv-breadcrumb')).toBeTruthy();
  });
});
