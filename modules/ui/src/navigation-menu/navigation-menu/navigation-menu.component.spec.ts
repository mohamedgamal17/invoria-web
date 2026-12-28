import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Bell, Folder, Home, LucideAngularModule, Package, Settings, Users } from 'lucide-angular';
import { IvSidebarComponent } from '../../sidebar';
import { IV_NAVIGATION_COMPONENTS } from '../index';
import type {
  IvNavigationItemVariant,
  IvNavigationOrientation,
  IvNavigationResponsiveMode,
  IvNavigationSubmenuTrigger,
} from './navigation-menu.types';

@Component({
  standalone: true,
  imports: [LucideAngularModule, ...IV_NAVIGATION_COMPONENTS],
  template: `
    <iv-navigation-menu
      [orientation]="orientation()"
      [variant]="variant()"
      [accordion]="accordion()"
      [submenuTrigger]="submenuTrigger()"
      [responsiveMode]="responsiveMode()"
      [responsiveBreakpoint]="responsiveBreakpoint()"
    >
      <iv-navigation-item [active]="true" (itemSelect)="onItemSelect('overview')">
        <iv-navigation-item-icon><lucide-icon [img]="homeIcon" [size]="16" /></iv-navigation-item-icon>
        <iv-navigation-item-label>Overview</iv-navigation-item-label>
      </iv-navigation-item>
      <iv-navigation-separator />
      <iv-navigation-group>
        <iv-navigation-group-label>Workspace</iv-navigation-group-label>
        <iv-navigation-item (itemSelect)="onItemSelect('catalog')">
          <iv-navigation-item-icon><lucide-icon [img]="folderIcon" [size]="16" /></iv-navigation-item-icon>
          <iv-navigation-item-label>Catalog</iv-navigation-item-label>
          <iv-navigation-item (itemSelect)="onItemSelect('products')">
            <iv-navigation-item-icon>
              <lucide-icon [img]="packageIcon" [size]="16" />
            </iv-navigation-item-icon>
            <iv-navigation-item-label>Products</iv-navigation-item-label>
            <iv-navigation-item-badge>12</iv-navigation-item-badge>
          </iv-navigation-item>
          <iv-navigation-item (itemSelect)="onItemSelect('customers')">
            <iv-navigation-item-icon>
              <lucide-icon [img]="usersIcon" [size]="16" />
            </iv-navigation-item-icon>
            <iv-navigation-item-label>Customers</iv-navigation-item-label>
          </iv-navigation-item>
        </iv-navigation-item>
        <iv-navigation-item (itemSelect)="onItemSelect('reports')">
          <iv-navigation-item-icon><lucide-icon [img]="bellIcon" [size]="16" /></iv-navigation-item-icon>
          <iv-navigation-item-label>Reports</iv-navigation-item-label>
          <iv-navigation-item (itemSelect)="onItemSelect('sales')">
            <iv-navigation-item-label>Sales Report</iv-navigation-item-label>
          </iv-navigation-item>
        </iv-navigation-item>
      </iv-navigation-group>
      <iv-navigation-item [disabled]="true" (itemSelect)="onItemSelect('settings')">
        <iv-navigation-item-icon>
          <lucide-icon [img]="settingsIcon" [size]="16" />
        </iv-navigation-item-icon>
        <iv-navigation-item-label>Settings</iv-navigation-item-label>
      </iv-navigation-item>
    </iv-navigation-menu>
  `,
})
class ComposableNavigationMenuHostComponent {
  readonly orientation = signal<IvNavigationOrientation>('vertical');
  readonly variant = signal<IvNavigationItemVariant>('default');
  readonly accordion = signal<boolean>(false);
  readonly submenuTrigger = signal<IvNavigationSubmenuTrigger>('click');
  readonly responsiveMode = signal<IvNavigationResponsiveMode>('none');
  readonly responsiveBreakpoint = signal<string>('(max-width: 768px)');
  readonly selectedItems: string[] = [];

  readonly homeIcon = Home;
  readonly folderIcon = Folder;
  readonly packageIcon = Package;
  readonly usersIcon = Users;
  readonly bellIcon = Bell;
  readonly settingsIcon = Settings;

  onItemSelect(itemKey: string): void {
    this.selectedItems.push(itemKey);
  }
}

@Component({
  standalone: true,
  imports: [LucideAngularModule, IvSidebarComponent, ...IV_NAVIGATION_COMPONENTS],
  template: `
    <iv-sidebar [collapsed]="collapsed()">
      <iv-navigation-menu orientation="vertical">
        <iv-navigation-item [active]="true">
          <iv-navigation-item-icon><lucide-icon [img]="homeIcon" [size]="16" /></iv-navigation-item-icon>
          <iv-navigation-item-label>Dashboard</iv-navigation-item-label>
        </iv-navigation-item>
        <iv-navigation-item [expanded]="true">
          <iv-navigation-item-icon><lucide-icon [img]="folderIcon" [size]="16" /></iv-navigation-item-icon>
          <iv-navigation-item-label>Catalog</iv-navigation-item-label>
          <iv-navigation-item [active]="true">
            <iv-navigation-item-icon>
              <lucide-icon [img]="packageIcon" [size]="16" />
            </iv-navigation-item-icon>
            <iv-navigation-item-label>Products</iv-navigation-item-label>
          </iv-navigation-item>
          <iv-navigation-item>
            <iv-navigation-item-icon><lucide-icon [img]="bellIcon" [size]="16" /></iv-navigation-item-icon>
            <iv-navigation-item-label>Alerts</iv-navigation-item-label>
          </iv-navigation-item>
        </iv-navigation-item>
        <iv-navigation-item>
          <iv-navigation-item-label>Uniconed</iv-navigation-item-label>
        </iv-navigation-item>
      </iv-navigation-menu>
    </iv-sidebar>
  `,
})
class SidebarNavigationMenuHostComponent {
  readonly collapsed = signal<boolean>(true);
  readonly homeIcon = Home;
  readonly folderIcon = Folder;
  readonly packageIcon = Package;
  readonly bellIcon = Bell;
}

function findItemWrapper(hostElement: HTMLElement, labelText: string): HTMLElement | null {
  const wrappers = Array.from(hostElement.querySelectorAll<HTMLElement>('.iv-navigation-item'));
  return (
    wrappers.find((wrapper) =>
      wrapper
        .querySelector(':scope > .iv-navigation-item__control')
        ?.textContent?.includes(labelText),
    ) ?? null
  );
}

function findItemControl(hostElement: HTMLElement, labelText: string): HTMLElement | null {
  return (
    findItemWrapper(hostElement, labelText)?.querySelector(
      ':scope > .iv-navigation-item__control',
    ) ?? null
  );
}

describe('IvNavigationMenuComponent', () => {
  describe('composable rendering & interaction', () => {
    let fixture: ComponentFixture<ComposableNavigationMenuHostComponent>;
    let host: ComposableNavigationMenuHostComponent;

    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [ComposableNavigationMenuHostComponent],
      }).compileComponents();

      fixture = TestBed.createComponent(ComposableNavigationMenuHostComponent);
      host = fixture.componentInstance;
      fixture.detectChanges();
    });

    afterEach(() => {
      document.body.querySelectorAll('.iv-overlay-root').forEach((overlayEl) => overlayEl.remove());
    });

    it('renders composable groups, separators, and items and emits item selection once', () => {
      const hostElement = fixture.nativeElement as HTMLElement;
      expect(hostElement.querySelectorAll('.iv-navigation-menu__separator').length).toBe(1);
      expect(hostElement.querySelectorAll('.iv-navigation-menu__group-header').length).toBe(1);
      expect(hostElement.querySelector('.iv-navigation-menu__group-header')?.textContent).toContain(
        'Workspace',
      );

      const catalogControl = findItemControl(hostElement, 'Catalog') as HTMLButtonElement;
      catalogControl.click();
      fixture.detectChanges();

      expect(hostElement.querySelector('iv-navigation-item-badge')?.textContent?.trim()).toBe('12');

      const overviewControl = findItemControl(hostElement, 'Overview') as HTMLButtonElement;
      overviewControl.click();
      fixture.detectChanges();

      expect(host.selectedItems).toEqual(['overview']);
    });

    it('supports accordion mode in vertical orientation', () => {
      host.accordion.set(true);
      fixture.detectChanges();

      const hostElement = fixture.nativeElement as HTMLElement;
      const catalogControl = findItemControl(hostElement, 'Catalog') as HTMLButtonElement;
      const reportsControl = findItemControl(hostElement, 'Reports') as HTMLButtonElement;

      catalogControl.click();
      fixture.detectChanges();
      expect(findItemControl(hostElement, 'Catalog')?.getAttribute('aria-expanded')).toBe('true');

      reportsControl.click();
      fixture.detectChanges();
      expect(findItemControl(hostElement, 'Reports')?.getAttribute('aria-expanded')).toBe('true');
      expect(findItemControl(hostElement, 'Catalog')?.getAttribute('aria-expanded')).toBe('false');
    });

    it('opens and closes horizontal dropdown on hover when submenuTrigger is hover', () => {
      vi.useFakeTimers();
      host.orientation.set('horizontal');
      host.submenuTrigger.set('hover');
      fixture.detectChanges();

      const hostElement = fixture.nativeElement as HTMLElement;
      const catalogWrapper = findItemWrapper(hostElement, 'Catalog') as HTMLElement;

      catalogWrapper.dispatchEvent(new MouseEvent('mouseenter'));
      fixture.detectChanges();
      const dropdownPanel = document.body.querySelector('.iv-navigation-item__dropdown-panel');
      expect(dropdownPanel).not.toBeNull();
      expect(
        dropdownPanel
          ?.querySelector('.iv-navigation-item')
          ?.classList.contains('iv-navigation-item--vertical'),
      ).toBe(true);

      catalogWrapper.dispatchEvent(new MouseEvent('mouseleave'));
      vi.advanceTimersByTime(150);
      fixture.detectChanges();
      vi.advanceTimersByTime(150);
      fixture.detectChanges();
      expect(document.body.querySelector('.iv-navigation-item__dropdown-panel')).toBeNull();
      vi.useRealTimers();
    });
  });

  describe('responsive breakpoint adaptation', () => {
    const originalMatchMedia = window.matchMedia;

    afterEach(() => {
      window.matchMedia = originalMatchMedia;
      document.body.querySelectorAll('.iv-overlay-root').forEach((overlayEl) => overlayEl.remove());
    });

    it('collapses horizontal menu into popover trigger below breakpoint and closes on item selection', async () => {
      const changeListeners: Array<(mediaEvent: MediaQueryListEvent) => void> = [];
      const mockMediaList = {
        matches: true,
        media: '(max-width: 768px)',
        onchange: null,
        addEventListener: (_type: string, listener: EventListenerOrEventListenerObject) => {
          changeListeners.push(listener as (mediaEvent: MediaQueryListEvent) => void);
        },
        removeEventListener: (_type: string, listener: EventListenerOrEventListenerObject) => {
          const listenerIndex = changeListeners.indexOf(
            listener as (mediaEvent: MediaQueryListEvent) => void,
          );
          if (listenerIndex >= 0) {
            changeListeners.splice(listenerIndex, 1);
          }
        },
        addListener: () => {},
        removeListener: () => {},
        dispatchEvent: () => true,
      } as unknown as MediaQueryList;

      window.matchMedia = vi.fn().mockReturnValue(mockMediaList);

      await TestBed.configureTestingModule({
        imports: [ComposableNavigationMenuHostComponent],
      }).compileComponents();

      const fixture = TestBed.createComponent(ComposableNavigationMenuHostComponent);
      const host = fixture.componentInstance;
      host.orientation.set('horizontal');
      host.responsiveMode.set('popover');
      fixture.detectChanges();

      const triggerButton = (fixture.nativeElement as HTMLElement).querySelector(
        '.iv-navigation-menu__mobile-trigger',
      ) as HTMLButtonElement;
      expect(triggerButton).not.toBeNull();

      triggerButton.click();
      fixture.detectChanges();

      const popover = document.body.querySelector('.iv-navigation-menu__mobile-popover');
      expect(popover).not.toBeNull();

      const popoverItem = popover?.querySelector(
        '.iv-navigation-item__control',
      ) as HTMLButtonElement;
      popoverItem.click();
      fixture.detectChanges();

      expect(host.selectedItems.length).toBe(1);
      expect(triggerButton.getAttribute('aria-expanded')).toBe('false');

      for (const listener of changeListeners) {
        listener({ matches: false } as MediaQueryListEvent);
      }
      fixture.detectChanges();
      expect(
        (fixture.nativeElement as HTMLElement).querySelector('.iv-navigation-menu__mobile-trigger'),
      ).toBeNull();
    });
  });

  describe('sidebar collapsed rail integration', () => {
    let fixture: ComponentFixture<SidebarNavigationMenuHostComponent>;

    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [SidebarNavigationMenuHostComponent],
      }).compileComponents();

      fixture = TestBed.createComponent(SidebarNavigationMenuHostComponent);
      fixture.detectChanges();
    });

    afterEach(() => {
      document.body.querySelectorAll('.iv-overlay-root').forEach((overlayEl) => overlayEl.remove());
    });

    it('renders rail items with accessible label fallback, active-ancestor highlight, and flyout panel', () => {
      const hostElement = fixture.nativeElement as HTMLElement;
      const dashboardWrapper = findItemWrapper(hostElement, 'Dashboard') as HTMLElement;
      const catalogWrapper = findItemWrapper(hostElement, 'Catalog') as HTMLElement;
      const uniconedControl = findItemControl(hostElement, 'Uniconed') as HTMLButtonElement;

      expect(dashboardWrapper.classList.contains('iv-navigation-item--collapsed-rail')).toBe(true);
      expect(catalogWrapper.classList.contains('iv-navigation-item--active-ancestor')).toBe(true);
      expect(uniconedControl.classList.contains('iv-navigation-item__control')).toBe(true);
      expect(uniconedControl.getAttribute('aria-label')).toBe('Uniconed');

      const catalogControl = catalogWrapper.querySelector(
        ':scope > .iv-navigation-item__control',
      ) as HTMLButtonElement;
      catalogControl.click();
      fixture.detectChanges();

      const flyoutPanel = document.body.querySelector('.iv-navigation-item__dropdown-panel');
      expect(flyoutPanel).not.toBeNull();
      expect(flyoutPanel?.textContent).toContain('Products');
      expect(flyoutPanel?.textContent).toContain('Alerts');

      const flyoutLeaf = flyoutPanel?.querySelectorAll(
        '.iv-navigation-item__control',
      )[0] as HTMLElement;
      flyoutLeaf.click();
      fixture.detectChanges();
      expect(catalogControl.getAttribute('aria-expanded')).toBe('false');
    });
  });
});
