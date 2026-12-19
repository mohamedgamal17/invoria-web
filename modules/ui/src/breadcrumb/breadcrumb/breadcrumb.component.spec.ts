import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Home, LucideAngularModule } from 'lucide-angular';
import { IV_BREADCRUMB_COMPONENTS, type IvBreadcrumbSeparator } from '../index';

@Component({
  standalone: true,
  imports: [...IV_BREADCRUMB_COMPONENTS, LucideAngularModule],
  template: `
    <iv-breadcrumb [separator]="separator()" [maxItems]="maxItems()" (itemClick)="clickedCount = clickedCount + 1">
      <iv-breadcrumb-item routerLink="/">
        <lucide-icon [img]="homeIcon" [size]="14" /> Home
      </iv-breadcrumb-item>
      <iv-breadcrumb-item routerLink="/catalog">Catalog</iv-breadcrumb-item>
      <iv-breadcrumb-item routerLink="/catalog/electronics">Electronics</iv-breadcrumb-item>
      <iv-breadcrumb-item>Wireless Mouse</iv-breadcrumb-item>
    </iv-breadcrumb>
  `,
})
class BreadcrumbHostComponent {
  separator = signal<IvBreadcrumbSeparator>('chevron');
  maxItems = signal<number | null>(null);
  clickedCount = 0;
  readonly homeIcon = Home;
}

describe('IvBreadcrumbComponent', () => {
  let fixture: ComponentFixture<BreadcrumbHostComponent>;
  let host: BreadcrumbHostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BreadcrumbHostComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(BreadcrumbHostComponent);
    host = fixture.componentInstance;
  });

  it('renders composed items with links and marks the last item as current page', () => {
    fixture.detectChanges();

    const links = fixture.nativeElement.querySelectorAll('.iv-breadcrumb__link');
    const current = fixture.nativeElement.querySelector('[aria-current="page"]') as HTMLElement;

    expect(links.length).toBe(3);
    expect(current.textContent?.trim()).toBe('Wireless Mouse');
  });

  it('collapses middle items when maxItems is exceeded and expands on click', () => {
    host.maxItems.set(3);
    fixture.detectChanges();

    const ellipsisButton = fixture.nativeElement.querySelector(
      '.iv-breadcrumb__ellipsis',
    ) as HTMLButtonElement;
    expect(ellipsisButton).toBeTruthy();

    const hiddenItems = fixture.nativeElement.querySelectorAll('iv-breadcrumb-item[hidden]');
    expect(hiddenItems.length).toBe(1);

    ellipsisButton.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.iv-breadcrumb__ellipsis')).toBeNull();
    expect(fixture.nativeElement.querySelectorAll('iv-breadcrumb-item[hidden]').length).toBe(0);
  });

  it('emits itemClick when a linked item is clicked', () => {
    fixture.detectChanges();

    const link = fixture.nativeElement.querySelector('.iv-breadcrumb__link') as HTMLAnchorElement;
    link.click();

    expect(host.clickedCount).toBe(1);
  });
});
