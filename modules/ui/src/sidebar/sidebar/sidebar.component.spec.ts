import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FileText, Folder, Home, LucideAngularModule } from 'lucide-angular';
import {
  IvListComponent,
  IvListItemComponent,
  IvListItemIconComponent,
  IvListItemLabelComponent,
} from '../../list';
import { IV_TREE_COMPONENTS } from '../../tree';
import { IvSidebarSectionComponent, IvSidebarSectionLabelComponent } from '../index';
import { IvSidebarComponent } from './sidebar.component';
import type { IvSidebarAppearance, IvSidebarMode, IvSidebarPosition } from './sidebar.types';

@Component({
  standalone: true,
  imports: [
    LucideAngularModule,
    IvSidebarComponent,
    IvSidebarSectionComponent,
    IvSidebarSectionLabelComponent,
    IvListComponent,
    IvListItemComponent,
    IvListItemIconComponent,
    IvListItemLabelComponent,
    ...IV_TREE_COMPONENTS,
  ],
  template: `
    <iv-sidebar
      [mode]="mode()"
      [appearance]="appearance()"
      [position]="position()"
      [(collapsed)]="collapsed"
      [width]="width()"
      [collapsedWidth]="collapsedWidth()"
      [ariaLabel]="ariaLabel()"
      [styleClass]="styleClass()"
      (collapsedChange)="onCollapsedChange($event)"
    >
      <div ivSidebarHeader data-testid="sidebar-header">Brand</div>

      <iv-sidebar-section>
        <iv-sidebar-section-label>Main</iv-sidebar-section-label>
        <iv-list>
          <iv-list-item [active]="true">
            <iv-list-item-icon><lucide-icon [img]="homeIcon" [size]="16" /></iv-list-item-icon>
            <iv-list-item-label>Overview</iv-list-item-label>
          </iv-list-item>
        </iv-list>
      </iv-sidebar-section>

      <iv-sidebar-section>
        <iv-sidebar-section-label>Workspace</iv-sidebar-section-label>
        <iv-tree>
          <iv-tree-item [expanded]="true">
            <iv-tree-item-icon><lucide-icon [img]="folderIcon" [size]="16" /></iv-tree-item-icon>
            <iv-tree-item-label>Catalog</iv-tree-item-label>
            <iv-tree-item [active]="true">
              <iv-tree-item-icon><lucide-icon [img]="fileIcon" [size]="16" /></iv-tree-item-icon>
              <iv-tree-item-label>Products</iv-tree-item-label>
            </iv-tree-item>
            <iv-tree-item>
              <iv-tree-item-icon><lucide-icon [img]="fileIcon" [size]="16" /></iv-tree-item-icon>
              <iv-tree-item-label>Categories</iv-tree-item-label>
            </iv-tree-item>
          </iv-tree-item>
        </iv-tree>
      </iv-sidebar-section>

      <div ivSidebarFooter data-testid="sidebar-footer">Footer</div>
    </iv-sidebar>
  `,
})
class SidebarHostComponent {
  readonly mode = signal<IvSidebarMode>('auto');
  readonly appearance = signal<IvSidebarAppearance>('default');
  readonly position = signal<IvSidebarPosition>('start');
  readonly collapsed = signal<boolean>(false);
  readonly width = signal<string>('260px');
  readonly collapsedWidth = signal<string>('64px');
  readonly ariaLabel = signal<string>('Main sidebar');
  readonly styleClass = signal<string>('custom-sidebar');
  readonly collapsedEvents: boolean[] = [];

  readonly homeIcon = Home;
  readonly folderIcon = Folder;
  readonly fileIcon = FileText;

  onCollapsedChange(nextCollapsed: boolean): void {
    this.collapsedEvents.push(nextCollapsed);
  }
}

describe('IvSidebarComponent', () => {
  let hostFixture: ComponentFixture<SidebarHostComponent>;
  let hostComponent: SidebarHostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarHostComponent, IvSidebarComponent],
    }).compileComponents();

    hostFixture = TestBed.createComponent(SidebarHostComponent);
    hostComponent = hostFixture.componentInstance;
    hostFixture.detectChanges();
  });

  it('renders with default mode, appearance, position, aria-label, and projected slots', () => {
    const hostElement = (hostFixture.nativeElement as HTMLElement).querySelector('iv-sidebar');
    expect(hostElement?.classList.contains('iv-sidebar')).toBe(true);
    expect(hostElement?.classList.contains('iv-sidebar--auto')).toBe(true);
    expect(hostElement?.classList.contains('iv-sidebar--default')).toBe(true);
    expect(hostElement?.classList.contains('iv-sidebar--start')).toBe(true);
    expect(hostElement?.classList.contains('custom-sidebar')).toBe(true);
    expect(hostElement?.classList.contains('iv-sidebar--collapsed')).toBe(false);

    const asideElement = hostElement?.querySelector('aside');
    expect(asideElement?.getAttribute('aria-label')).toBe('Main sidebar');

    expect(hostElement?.querySelector('[data-testid="sidebar-header"]')?.textContent).toContain(
      'Brand',
    );
    expect(hostElement?.querySelector('[data-testid="sidebar-footer"]')?.textContent).toContain(
      'Footer',
    );
  });

  it('applies appearance, position, and mode classes', () => {
    hostComponent.appearance.set('floating');
    hostComponent.position.set('end');
    hostComponent.mode.set('overlay');
    hostFixture.detectChanges();

    const hostElement = (hostFixture.nativeElement as HTMLElement).querySelector('iv-sidebar');
    expect(hostElement?.classList.contains('iv-sidebar--floating')).toBe(true);
    expect(hostElement?.classList.contains('iv-sidebar--end')).toBe(true);
    expect(hostElement?.classList.contains('iv-sidebar--overlay')).toBe(true);
  });

  it('toggles collapsed state via toggleCollapsed() and hides section labels', () => {
    const sidebarDebug = hostFixture.debugElement.children[0];
    const sidebarInstance = sidebarDebug.componentInstance as IvSidebarComponent;

    expect(
      (hostFixture.nativeElement as HTMLElement).querySelector('.iv-sidebar-section__label'),
    ).not.toBeNull();

    sidebarInstance.toggleCollapsed();
    hostFixture.detectChanges();

    const hostElement = (hostFixture.nativeElement as HTMLElement).querySelector('iv-sidebar');
    expect(hostComponent.collapsed()).toBe(true);
    expect(hostComponent.collapsedEvents).toEqual([true]);
    expect(hostElement?.classList.contains('iv-sidebar--collapsed')).toBe(true);
    expect(
      (hostFixture.nativeElement as HTMLElement).querySelector('.iv-sidebar-section__label'),
    ).toBeNull();
  });

  it('collapses when overlay backdrop is clicked', () => {
    hostComponent.mode.set('overlay');
    hostComponent.collapsed.set(false);
    hostFixture.detectChanges();

    const backdrop = (hostFixture.nativeElement as HTMLElement).querySelector(
      '.iv-sidebar__backdrop',
    ) as HTMLElement;
    backdrop.click();
    hostFixture.detectChanges();

    expect(hostComponent.collapsed()).toBe(true);
    expect(hostComponent.collapsedEvents).toEqual([true]);
  });

  it('clips header and footer text when collapsed to prevent overflow', () => {
    hostComponent.collapsed.set(true);
    hostFixture.detectChanges();

    const header = (hostFixture.nativeElement as HTMLElement).querySelector(
      '.iv-sidebar__header',
    ) as HTMLElement;
    const footer = (hostFixture.nativeElement as HTMLElement).querySelector(
      '.iv-sidebar__footer',
    ) as HTMLElement;

    expect(getComputedStyle(header).overflow).toBe('hidden');
    expect(getComputedStyle(footer).overflow).toBe('hidden');
  });

  it('opens a flyout for collapsed tree parents, highlights active descendants, and closes on leaf click', () => {
    hostComponent.collapsed.set(true);
    hostFixture.detectChanges();

    const hostElement = hostFixture.nativeElement as HTMLElement;
    const catalogItem = hostElement.querySelector('iv-tree-item .iv-tree-item');
    const catalogButton = catalogItem?.querySelector(
      '.iv-tree-item__content',
    ) as HTMLButtonElement | null;

    expect(catalogItem?.classList.contains('iv-tree-item--collapsed-rail')).toBe(true);
    expect(catalogItem?.classList.contains('iv-tree-item--active-ancestor')).toBe(true);
    expect(catalogButton?.getAttribute('aria-haspopup')).toBe('menu');
    expect(catalogButton?.getAttribute('aria-expanded')).toBe('false');

    catalogButton?.click();
    hostFixture.detectChanges();

    expect(catalogButton?.getAttribute('aria-expanded')).toBe('true');

    const flyoutPanel = document.body.querySelector('.iv-tree-item__flyout-panel');
    expect(flyoutPanel).not.toBeNull();

    const flyoutItems = flyoutPanel?.querySelectorAll('.iv-tree-item__flyout-tree iv-tree-item');
    expect(flyoutItems?.length).toBe(2);

    const productsButton = flyoutItems?.[0]?.querySelector(
      '.iv-tree-item__content',
    ) as HTMLButtonElement | null;
    expect(productsButton?.textContent).toContain('Products');

    productsButton?.click();
    hostFixture.detectChanges();

    expect(catalogButton?.getAttribute('aria-expanded')).toBe('false');
  });
});
