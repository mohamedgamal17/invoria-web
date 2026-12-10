import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Home } from 'lucide-angular';
import { IvBreadcrumbComponent } from './breadcrumb.component';
import type { IvBreadcrumbItem } from './breadcrumb.types';

describe('IvBreadcrumbComponent', () => {
  let fixture: ComponentFixture<IvBreadcrumbComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IvBreadcrumbComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(IvBreadcrumbComponent);
  });

  it('renders items with links and marks the last item as current page', () => {
    const trail: readonly IvBreadcrumbItem[] = [
      { label: 'Products', routerLink: ['/products'] },
      { label: 'Wireless Mouse' },
    ];
    fixture.componentRef.setInput('home', { label: 'Home', routerLink: ['/'], icon: Home });
    fixture.componentRef.setInput('items', trail);
    fixture.detectChanges();

    const links = fixture.nativeElement.querySelectorAll('.iv-breadcrumb__link');
    const current = fixture.nativeElement.querySelector('[aria-current="page"]') as HTMLElement;

    expect(links.length).toBe(2);
    expect(current.textContent?.trim()).toBe('Wireless Mouse');
  });

  it('collapses middle items when maxItems is exceeded and expands on click', () => {
    const trail: readonly IvBreadcrumbItem[] = [
      { label: 'Catalog', routerLink: ['/catalog'] },
      { label: 'Electronics', routerLink: ['/catalog/electronics'] },
      { label: 'Accessories', routerLink: ['/catalog/accessories'] },
      { label: 'USB-C Hub' },
    ];
    fixture.componentRef.setInput('items', trail);
    fixture.componentRef.setInput('maxItems', 3);
    fixture.detectChanges();

    const ellipsisButton = fixture.nativeElement.querySelector(
      '.iv-breadcrumb__ellipsis',
    ) as HTMLButtonElement;
    expect(ellipsisButton).toBeTruthy();

    ellipsisButton.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.iv-breadcrumb__ellipsis')).toBeNull();
    expect(fixture.nativeElement.querySelectorAll('.iv-breadcrumb__entry').length).toBe(4);
  });

  it('emits itemClick when a linked item is clicked', () => {
    const clicked: IvBreadcrumbItem[] = [];
    fixture.componentInstance.itemClick.subscribe((item) => clicked.push(item));

    const trail: readonly IvBreadcrumbItem[] = [
      { label: 'Orders', routerLink: ['/orders'] },
      { label: 'ORD-1024' },
    ];
    fixture.componentRef.setInput('items', trail);
    fixture.detectChanges();

    const link = fixture.nativeElement.querySelector('.iv-breadcrumb__link') as HTMLAnchorElement;
    link.click();

    expect(clicked).toEqual([trail[0]]);
  });
});
