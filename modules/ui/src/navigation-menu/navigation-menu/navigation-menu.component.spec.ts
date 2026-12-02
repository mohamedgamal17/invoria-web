import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Bell, Folder, Home, Package, Settings, Users } from 'lucide-angular';
import { IvSidebarComponent } from '../../sidebar';
import { IvNavigationItemComponent } from '../navigation-item/navigation-item.component';
import { IvNavigationMenuComponent } from './navigation-menu.component';
import type {
  IvNavigationItem,
  IvNavigationItemSelectEvent,
  IvNavigationItemVariant,
  IvNavigationOrientation,
  IvNavigationResponsiveMode,
  IvNavigationSubmenuTrigger,
} from './navigation-menu.types';

@Component({
  standalone: true,
  imports: [IvNavigationMenuComponent],
  template: `
    <iv-navigation-menu
      [items]="items()"
      [orientation]="orientation()"
      [variant]="variant()"
      [accordion]="accordion()"
      [submenuTrigger]="submenuTrigger()"
      [responsiveMode]="responsiveMode()"
      [responsiveBreakpoint]="responsiveBreakpoint()"
      (itemSelect)="onItemSelect($event)"
    />
  `,
})
class DataDrivenNavHostComponent {
  readonly orientation = signal<IvNavigationOrientation>('vertical');
  readonly variant = signal<IvNavigationItemVariant>('default');
  readonly accordion = signal<boolean>(false);
  readonly submenuTrigger = signal<IvNavigationSubmenuTrigger>('click');
  readonly responsiveMode = signal<IvNavigationResponsiveMode>('none');
  readonly responsiveBreakpoint = signal<string>('(max-width: 768px)');
  readonly selectedEvents: IvNavigationItemSelectEvent[] = [];

  readonly items = signal<IvNavigationItem[]>([
    { id: 'overview', label: 'Overview', icon: Home, active: true },
    { id: 'sep-1', label: '', separator: true },
    {
      id: 'group-workspace',
      label: 'Workspace',
      isGroup: true,
      items: [
        {
          id: 'catalog',
          label: 'Catalog',
          icon: Folder,
          items: [
            { id: 'products', label: 'Products', icon: Package, badge: 12 },
            { id: 'customers', label: 'Customers', icon: Users },
          ],
        },
        {
          id: 'reports',
          label: 'Reports',
          icon: Bell,
          items: [{ id: 'sales', label: 'Sales Report' }],
        },
      ],
    },
    { id: 'settings', label: 'Settings', icon: Settings, disabled: true },
  ]);

  onItemSelect(selectionEvent: IvNavigationItemSelectEvent): void {
    this.selectedEvents.push(selectionEvent);
  }
}

@Component({
  standalone: true,
  imports: [IvSidebarComponent, IvNavigationMenuComponent, IvNavigationItemComponent],
  template: `
    <iv-sidebar [collapsed]="collapsed()">
      <iv-navigation-menu orientation="vertical">
        <iv-navigation-item label="Dashboard" [icon]="homeIcon" [active]="true" />
        <iv-navigation-item label="Catalog" [icon]="folderIcon" [expanded]="true">
          <iv-navigation-item label="Products" [icon]="packageIcon" [active]="true" />
          <iv-navigation-item label="Alerts" [icon]="bellIcon" />
        </iv-navigation-item>
        <iv-navigation-item label="Uniconed" />
      </iv-navigation-menu>
    </iv-sidebar>
  `,
})
class SidebarNavHostComponent {
  readonly collapsed = signal<boolean>(true);
  readonly homeIcon = Home;
  readonly folderIcon = Folder;
  readonly packageIcon = Package;
  readonly bellIcon = Bell;
}

describe('IvNavigationMenuComponent', () => {
  describe('data-driven rendering & interaction', () => {
    let fixture: ComponentFixture<DataDrivenNavHostComponent>;
    let host: DataDrivenNavHostComponent;

    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [DataDrivenNavHostComponent],
      }).compileComponents();

      fixture = TestBed.createComponent(DataDrivenNavHostComponent);
      host = fixture.componentInstance;
      fixture.detectChanges();
    });

    it('renders groups, separators, items, and invokes command + itemSelect once', () => {
      let commandCount = 0;
      host.items.update((currentItems) =>
        currentItems.map((navItem) =>
          navItem.id === 'overview'
            ? {
                ...navItem,
                command: () => {
                  commandCount += 1;
                },
              }
            : navItem,
        ),
      );
      fixture.detectChanges();

      const hostElement = fixture.nativeElement as HTMLElement;
      expect(hostElement.querySelectorAll('.iv-navigation-menu__separator').length).toBe(1);
      expect(hostElement.querySelectorAll('.iv-navigation-menu__group-header').length).toBe(1);
      expect(hostElement.querySelector('.iv-navigation-menu__group-header')?.textContent).toContain(
        'Workspace',
      );

      const firstButton = hostElement.querySelector(
        '.iv-navigation-item__control',
      ) as HTMLButtonElement;
      firstButton.click();
      fixture.detectChanges();

      expect(commandCount).toBe(1);
      expect(host.selectedEvents.length).toBe(1);
      expect(host.selectedEvents[0]?.item.id).toBe('overview');
    });

    it('supports accordion mode in vertical orientation', () => {
      host.accordion.set(true);
      host.items.set([
        {
          id: 'catalog',
          label: 'Catalog',
          icon: Folder,
          items: [{ id: 'products', label: 'Products' }],
        },
        {
          id: 'reports',
          label: 'Reports',
          icon: Bell,
          items: [{ id: 'sales', label: 'Sales' }],
        },
      ]);
      fixture.detectChanges();

      const hostElement = fixture.nativeElement as HTMLElement;
      const rootControls = Array.from(
        hostElement.querySelectorAll(
          '.iv-navigation-menu > iv-navigation-item .iv-navigation-item__control',
        ),
      ) as HTMLButtonElement[];

      rootControls[0].click();
      fixture.detectChanges();
      expect(rootControls[0].getAttribute('aria-expanded')).toBe('true');

      rootControls[1].click();
      fixture.detectChanges();
      expect(rootControls[1].getAttribute('aria-expanded')).toBe('true');
      expect(rootControls[0].getAttribute('aria-expanded')).toBe('false');
    });

    it('opens and closes horizontal dropdown on hover when submenuTrigger is hover', () => {
      vi.useFakeTimers();
      host.orientation.set('horizontal');
      host.submenuTrigger.set('hover');
      host.items.set([
        {
          id: 'catalog',
          label: 'Catalog',
          icon: Folder,
          items: [{ id: 'products', label: 'Products' }],
        },
      ]);
      fixture.detectChanges();

      const itemWrapper = (fixture.nativeElement as HTMLElement).querySelector(
        '.iv-navigation-item',
      ) as HTMLElement;

      itemWrapper.dispatchEvent(new MouseEvent('mouseenter'));
      fixture.detectChanges();
      const dropdownPanel = document.body.querySelector('.iv-navigation-item__dropdown-panel');
      expect(dropdownPanel).not.toBeNull();
      expect(
        dropdownPanel
          ?.querySelector('.iv-navigation-item')
          ?.classList.contains('iv-navigation-item--vertical'),
      ).toBe(true);

      itemWrapper.dispatchEvent(new MouseEvent('mouseleave'));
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
    });

    it('collapses horizontal menu into popover trigger below breakpoint and closes on item selection', () => {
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

      TestBed.configureTestingModule({
        imports: [DataDrivenNavHostComponent],
      });

      const fixture = TestBed.createComponent(DataDrivenNavHostComponent);
      const host = fixture.componentInstance;
      host.orientation.set('horizontal');
      host.responsiveMode.set('popover');
      host.items.set([
        { id: 'overview', label: 'Overview', icon: Home },
        { id: 'customers', label: 'Customers', icon: Users },
      ]);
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

      expect(host.selectedEvents.length).toBe(1);
      expect(triggerButton.getAttribute('aria-expanded')).toBe('false');

      // Transition back to desktop viewport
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
    let fixture: ComponentFixture<SidebarNavHostComponent>;

    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [SidebarNavHostComponent],
      }).compileComponents();

      fixture = TestBed.createComponent(SidebarNavHostComponent);
      fixture.detectChanges();
    });

    it('renders rail items with monogram fallback, active-ancestor highlight, and flyout panel', () => {
      const hostElement = fixture.nativeElement as HTMLElement;
      const items = hostElement.querySelectorAll('.iv-navigation-item');

      expect(items[0]?.classList.contains('iv-navigation-item--collapsed-rail')).toBe(true);
      expect(items[1]?.classList.contains('iv-navigation-item--active-ancestor')).toBe(true);

      const uniconedMonogram = items[2]?.querySelector('.iv-navigation-item__monogram');
      expect(uniconedMonogram?.textContent?.trim()).toBe('U');

      const catalogControl = items[1]?.querySelector(
        '.iv-navigation-item__control',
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
