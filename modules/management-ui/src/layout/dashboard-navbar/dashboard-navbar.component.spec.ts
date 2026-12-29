import { signal } from '@angular/core';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { ThemeService } from '@invoria/core';
import { DashboardNavbarComponent } from './dashboard-navbar.component';

describe('DashboardNavbarComponent', () => {
  let fixture: ComponentFixture<DashboardNavbarComponent>;
  let isDark: ReturnType<typeof signal<boolean>>;
  let toggleDark: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    isDark = signal(false);
    toggleDark = vi.fn(() => isDark.update((current) => !current));

    TestBed.resetTestingModule();
    await TestBed.configureTestingModule({
      imports: [DashboardNavbarComponent],
      providers: [
        provideRouter([]),
        {
          provide: ThemeService,
          useValue: { isDark, toggleDark },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardNavbarComponent);
    fixture.detectChanges();
  });

  it('renders usable controls and emits menuClick and collapseToggle', () => {
    const onMenuClick = vi.fn();
    const onCollapseToggle = vi.fn();
    fixture.componentInstance.menuClick.subscribe(onMenuClick);
    fixture.componentInstance.collapseToggle.subscribe(onCollapseToggle);

    const mobileBtn = fixture.nativeElement.querySelector(
      'button[aria-label="Open navigation menu"]',
    ) as HTMLButtonElement;
    const collapseBtn = fixture.nativeElement.querySelector(
      'button[aria-label="Collapse sidebar"]',
    ) as HTMLButtonElement;
    const themeBtn = fixture.nativeElement.querySelector(
      'button[aria-label="Switch to dark mode"]',
    ) as HTMLButtonElement;

    expect(mobileBtn).toBeTruthy();
    expect(collapseBtn).toBeTruthy();
    expect(themeBtn).toBeTruthy();

    mobileBtn.click();
    collapseBtn.click();
    themeBtn.click();

    expect(onMenuClick).toHaveBeenCalledTimes(1);
    expect(onCollapseToggle).toHaveBeenCalledTimes(1);
    expect(toggleDark).toHaveBeenCalledTimes(1);
  });

  it('places responsive visibility classes on wrapper elements instead of iv-button', () => {
    const mobileBtn = fixture.nativeElement.querySelector(
      'button[aria-label="Open navigation menu"]',
    ) as HTMLButtonElement;
    const collapseBtn = fixture.nativeElement.querySelector(
      'button[aria-label="Collapse sidebar"]',
    ) as HTMLButtonElement;

    const mobileWrapper = mobileBtn.closest('div');
    const collapseWrapper = collapseBtn.closest('div');

    expect(mobileWrapper?.classList.contains('md:hidden')).toBe(true);
    expect(collapseWrapper?.classList.contains('hidden')).toBe(true);
    expect(collapseWrapper?.classList.contains('md:inline-flex')).toBe(true);
    expect(mobileBtn.classList.contains('md:hidden')).toBe(false);
    expect(collapseBtn.classList.contains('hidden')).toBe(false);
    expect(collapseBtn.classList.contains('md:inline-flex')).toBe(false);
  });

  it('does not render the removed user menu button or dead menu items', () => {
    const text = fixture.nativeElement.textContent as string;
    expect(fixture.nativeElement.querySelector('button[aria-label="Open user menu"]')).toBeNull();
    expect(text).not.toContain('Mohamed Gamal');
    expect(text).not.toContain('Profile');
    expect(text).not.toContain('Settings');
    expect(text).not.toContain('Log out');
  });

  it('renders breadcrumb items inside iv-breadcrumb', () => {
    fixture.componentRef.setInput('breadcrumbs', [
      { label: 'Inventory' },
      { label: 'Products', routerLink: ['/products'] },
      { label: 'Widget Pro' },
    ]);
    fixture.detectChanges();

    const nav = fixture.nativeElement.querySelector('nav.iv-breadcrumb');
    expect(nav).toBeTruthy();
    expect(nav.textContent).toContain('Inventory');
    expect(nav.textContent).toContain('Products');
    expect(nav.textContent).toContain('Widget Pro');
  });
});
