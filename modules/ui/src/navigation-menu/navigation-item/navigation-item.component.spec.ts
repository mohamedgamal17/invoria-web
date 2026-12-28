import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { Bell, Folder, Home, LucideAngularModule, Package, Settings } from 'lucide-angular';
import { IV_NAVIGATION_COMPONENTS } from '../index';
import type {
  IvNavigationItemVariant,
  IvNavigationOrientation,
} from '../navigation-menu/navigation-menu.types';

@Component({
  standalone: true,
  template: '<p>Dummy Route</p>',
})
class DummyRouteComponent {}

@Component({
  standalone: true,
  imports: [LucideAngularModule, ...IV_NAVIGATION_COMPONENTS],
  template: `
    <iv-navigation-menu [orientation]="orientation()" [variant]="menuVariant()">
      <iv-navigation-item [active]="true" (itemSelect)="onSelect('overview')">
        <iv-navigation-item-icon><lucide-icon [img]="homeIcon" [size]="16" /></iv-navigation-item-icon>
        <iv-navigation-item-label>Overview</iv-navigation-item-label>
        @if (badgeValue() !== null) {
          <iv-navigation-item-badge>{{ badgeValue() }}</iv-navigation-item-badge>
        }
      </iv-navigation-item>
      <iv-navigation-item href="https://example.com/docs" target="_blank" (itemSelect)="onSelect('docs')">
        <iv-navigation-item-icon><lucide-icon [img]="bellIcon" [size]="16" /></iv-navigation-item-icon>
        <iv-navigation-item-label>Docs</iv-navigation-item-label>
      </iv-navigation-item>
      <iv-navigation-item [(expanded)]="catalogExpanded">
        <iv-navigation-item-icon><lucide-icon [img]="folderIcon" [size]="16" /></iv-navigation-item-icon>
        <iv-navigation-item-label>Catalog</iv-navigation-item-label>
        <iv-navigation-item routerLink="/products" (itemSelect)="onSelect('products')">
          <iv-navigation-item-icon>
            <lucide-icon [img]="packageIcon" [size]="16" />
          </iv-navigation-item-icon>
          <iv-navigation-item-label>Products</iv-navigation-item-label>
        </iv-navigation-item>
        <iv-navigation-item [disabled]="true" (itemSelect)="onSelect('archived')">
          <iv-navigation-item-label>Archived</iv-navigation-item-label>
        </iv-navigation-item>
      </iv-navigation-item>
      <iv-navigation-item [disabled]="true" (itemSelect)="onSelect('disabled')">
        <iv-navigation-item-icon><lucide-icon [img]="settingsIcon" [size]="16" /></iv-navigation-item-icon>
        <iv-navigation-item-label>Disabled</iv-navigation-item-label>
      </iv-navigation-item>
    </iv-navigation-menu>
  `,
})
class NavigationItemHostComponent {
  readonly orientation = signal<IvNavigationOrientation>('vertical');
  readonly menuVariant = signal<IvNavigationItemVariant>('default');
  readonly badgeValue = signal<string | number | null>(0);
  readonly catalogExpanded = signal<boolean>(false);
  readonly selectedItems: string[] = [];

  readonly homeIcon = Home;
  readonly bellIcon = Bell;
  readonly folderIcon = Folder;
  readonly packageIcon = Package;
  readonly settingsIcon = Settings;

  onSelect(itemKey: string): void {
    this.selectedItems.push(itemKey);
  }
}

@Component({
  standalone: true,
  imports: [LucideAngularModule, ...IV_NAVIGATION_COMPONENTS],
  template: `
    <iv-navigation-item variant="pill" [active]="true">
      <iv-navigation-item-icon><lucide-icon [img]="homeIcon" [size]="16" /></iv-navigation-item-icon>
      <iv-navigation-item-label>Standalone</iv-navigation-item-label>
    </iv-navigation-item>
  `,
})
class StandaloneNavigationItemHostComponent {
  readonly homeIcon = Home;
}

describe('IvNavigationItemComponent', () => {
  let hostFixture: ComponentFixture<NavigationItemHostComponent>;
  let hostComponent: NavigationItemHostComponent;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavigationItemHostComponent, StandaloneNavigationItemHostComponent],
      providers: [
        provideRouter([
          { path: 'products', component: DummyRouteComponent },
          { path: '**', component: DummyRouteComponent },
        ]),
      ],
    }).compileComponents();

    router = TestBed.inject(Router);
    hostFixture = TestBed.createComponent(NavigationItemHostComponent);
    hostComponent = hostFixture.componentInstance;
    hostFixture.detectChanges();
  });

  it('renders label, icon, active state, and badge (including 0)', () => {
    const firstItem = (hostFixture.nativeElement as HTMLElement).querySelector(
      '.iv-navigation-item',
    );
    const control = firstItem?.querySelector('.iv-navigation-item__control') as HTMLButtonElement;

    expect(control.tagName).toBe('BUTTON');
    expect(control.textContent).toContain('Overview');
    expect(control.querySelector('lucide-icon')).not.toBeNull();
    expect(firstItem?.classList.contains('iv-navigation-item--active')).toBe(true);
    expect(control.getAttribute('aria-current')).toBe('page');
    expect(control.querySelector('.iv-navigation-item__badge')?.textContent?.trim()).toBe('0');

    hostComponent.badgeValue.set(null);
    hostFixture.detectChanges();
    expect(control.querySelector('.iv-navigation-item__badge')).toBeNull();
  });

  it('renders external href anchor with automatic noopener noreferrer when target is _blank', () => {
    const items = (hostFixture.nativeElement as HTMLElement).querySelectorAll(
      '.iv-navigation-item',
    );
    const docsControl = items[1]?.querySelector(
      '.iv-navigation-item__control',
    ) as HTMLAnchorElement;

    expect(docsControl.tagName).toBe('A');
    expect(docsControl.getAttribute('href')).toBe('https://example.com/docs');
    expect(docsControl.getAttribute('target')).toBe('_blank');
    expect(docsControl.getAttribute('rel')).toBe('noopener noreferrer');
  });

  it('toggles inline submenu in vertical mode and renders routerLink child with active state', async () => {
    const items = (hostFixture.nativeElement as HTMLElement).querySelectorAll(
      '.iv-navigation-item',
    );
    const catalogControl = items[2]?.querySelector(
      '.iv-navigation-item__control',
    ) as HTMLButtonElement;

    expect(hostComponent.catalogExpanded()).toBe(false);
    catalogControl.click();
    hostFixture.detectChanges();
    expect(hostComponent.catalogExpanded()).toBe(true);

    const childAnchor = (hostFixture.nativeElement as HTMLElement).querySelector(
      '.iv-navigation-item__children a.iv-navigation-item__control',
    ) as HTMLAnchorElement;
    expect(childAnchor).not.toBeNull();
    expect(childAnchor.textContent).toContain('Products');

    await router.navigateByUrl('/products');
    hostFixture.detectChanges();
    await hostFixture.whenStable();
    hostFixture.detectChanges();

    expect(childAnchor.getAttribute('aria-current')).toBe('page');
    const catalogItemWrapper = (hostFixture.nativeElement as HTMLElement).querySelectorAll(
      '.iv-navigation-item',
    )[2];
    expect(catalogItemWrapper?.classList.contains('iv-navigation-item--active-ancestor')).toBe(
      true,
    );
  });

  it('opens anchored dropdown panel in horizontal mode and closes on leaf click', () => {
    hostComponent.orientation.set('horizontal');
    hostFixture.detectChanges();

    const items = (hostFixture.nativeElement as HTMLElement).querySelectorAll(
      '.iv-navigation-item',
    );
    const catalogControl = items[2]?.querySelector(
      '.iv-navigation-item__control',
    ) as HTMLButtonElement;

    expect(catalogControl.getAttribute('aria-haspopup')).toBe('menu');
    expect(catalogControl.getAttribute('aria-expanded')).toBe('false');

    catalogControl.click();
    hostFixture.detectChanges();

    expect(catalogControl.getAttribute('aria-expanded')).toBe('true');
    const dropdownPanel = document.body.querySelector('.iv-navigation-item__dropdown-panel');
    expect(dropdownPanel).not.toBeNull();

    const dropdownItems = dropdownPanel?.querySelectorAll('.iv-navigation-item__control');
    expect(dropdownItems?.length).toBe(2);

    (dropdownItems?.[0] as HTMLElement).click();
    hostFixture.detectChanges();

    expect(hostComponent.selectedItems).toContain('products');
    expect(catalogControl.getAttribute('aria-expanded')).toBe('false');
  });

  it('blocks clicks on disabled items', () => {
    const items = (hostFixture.nativeElement as HTMLElement).querySelectorAll(
      '.iv-navigation-item',
    );
    const disabledItem = items[items.length - 1];
    const disabledButton = disabledItem?.querySelector(
      '.iv-navigation-item__control',
    ) as HTMLButtonElement;

    expect(disabledButton.disabled).toBe(true);
    expect(disabledItem?.classList.contains('iv-navigation-item--disabled')).toBe(true);

    disabledButton.click();
    hostFixture.detectChanges();

    expect(hostComponent.selectedItems).toEqual([]);
  });

  it('renders standalone without parent menu', () => {
    const standaloneFixture = TestBed.createComponent(StandaloneNavigationItemHostComponent);
    standaloneFixture.detectChanges();

    const itemElement = (standaloneFixture.nativeElement as HTMLElement).querySelector(
      '.iv-navigation-item',
    );
    expect(itemElement?.textContent).toContain('Standalone');
    expect(itemElement?.classList.contains('iv-navigation-item--pill')).toBe(true);
    expect(itemElement?.classList.contains('iv-navigation-item--active')).toBe(true);
  });
});
