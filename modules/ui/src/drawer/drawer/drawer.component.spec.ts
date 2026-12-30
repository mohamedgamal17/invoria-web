import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  IV_DRAWER_COMPONENTS,
  type IvDrawerCloseReason,
  type IvDrawerPosition,
  type IvDrawerSize,
  type IvDrawerVariant,
} from '../index';

@Component({
  standalone: true,
  imports: [...IV_DRAWER_COMPONENTS],
  template: `
    <iv-drawer
      [(visible)]="visible"
      [position]="position()"
      [size]="size()"
      [variant]="variant()"
      [backdrop]="backdrop()"
      [lockScroll]="lockScroll()"
      [closable]="closable()"
      [showHandle]="showHandle()"
      [closeDuration]="closeDuration()"
      [ariaLabel]="ariaLabel()"
      [styleClass]="styleClass()"
      (opened)="onOpened()"
      (beforeClose)="onBeforeClose($event)"
      (closed)="onClosed($event)"
    >
      <iv-drawer-header>
        <iv-drawer-title>{{ title() }}</iv-drawer-title>
        <iv-drawer-description>{{ description() }}</iv-drawer-description>
      </iv-drawer-header>
      <iv-drawer-body data-testid="drawer-body">Drawer Content</iv-drawer-body>
      <iv-drawer-footer data-testid="drawer-footer">Footer Actions</iv-drawer-footer>
    </iv-drawer>
  `,
})
class TestDrawerHostComponent {
  readonly visible = signal(false);
  readonly position = signal<IvDrawerPosition>('right');
  readonly size = signal<IvDrawerSize>('md');
  readonly variant = signal<IvDrawerVariant>('default');
  readonly backdrop = signal(true);
  readonly lockScroll = signal(true);
  readonly closable = signal(true);
  readonly showHandle = signal(false);
  readonly closeDuration = signal(240);
  readonly title = signal('Filter Orders');
  readonly description = signal('Refine results by status and date.');
  readonly ariaLabel = signal('');
  readonly styleClass = signal('');

  openCount = 0;
  readonly beforeCloseReasons: IvDrawerCloseReason[] = [];
  readonly closeReasons: IvDrawerCloseReason[] = [];

  onOpened(): void {
    this.openCount += 1;
  }

  onBeforeClose(reason: IvDrawerCloseReason): void {
    this.beforeCloseReasons.push(reason);
  }

  onClosed(reason: IvDrawerCloseReason): void {
    this.closeReasons.push(reason);
  }
}

describe('IvDrawerComponent', () => {
  let fixture: ComponentFixture<TestDrawerHostComponent>;
  let host: TestDrawerHostComponent;

  beforeEach(async () => {
    vi.useFakeTimers();
    await TestBed.configureTestingModule({
      imports: [TestDrawerHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestDrawerHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    host.visible.set(false);
    fixture.detectChanges();
    vi.advanceTimersByTime(500);
    vi.useRealTimers();
    document.querySelectorAll('.iv-overlay-root').forEach((element) => element.remove());
  });

  function getRoot(): HTMLElement | null {
    return document.querySelector('.iv-drawer-overlay-root');
  }

  function getPanel(): HTMLElement | null {
    return document.querySelector('.iv-drawer-panel');
  }

  function getBackdrop(): HTMLElement | null {
    return document.querySelector('.iv-overlay-backdrop');
  }

  function getCloseButton(): HTMLButtonElement | null {
    return document.querySelector('.iv-drawer-close');
  }

  function getHandle(): HTMLElement | null {
    return document.querySelector('.iv-drawer-handle');
  }

  it('should stay detached when visible is false and render composed slots when true', () => {
    expect(getPanel()).toBeNull();

    host.visible.set(true);
    fixture.detectChanges();

    expect(getPanel()).not.toBeNull();
    expect(host.openCount).toBe(1);
    expect(document.querySelector('.iv-drawer-title')?.textContent).toBe('Filter Orders');
    expect(document.querySelector('.iv-drawer-description')?.textContent).toBe(
      'Refine results by status and date.',
    );
    expect(document.querySelector('[data-testid="drawer-body"]')?.textContent).toContain(
      'Drawer Content',
    );
    expect(document.querySelector('[data-testid="drawer-footer"]')?.textContent).toContain(
      'Footer Actions',
    );
  });

  it('should emit close-button reason and wait for closeDuration before detaching', () => {
    host.visible.set(true);
    fixture.detectChanges();

    getCloseButton()?.click();
    fixture.detectChanges();

    expect(host.visible()).toBe(false);
    expect(document.querySelector('.iv-overlay-root--closing')).not.toBeNull();
    expect(host.beforeCloseReasons).toEqual(['close-button']);
    expect(host.closeReasons).toEqual([]);

    vi.advanceTimersByTime(239);
    fixture.detectChanges();
    expect(getPanel()).not.toBeNull();

    vi.advanceTimersByTime(1);
    fixture.detectChanges();

    expect(getPanel()).toBeNull();
    expect(host.closeReasons).toEqual(['close-button']);
  });

  it('should hide close button and block Escape and backdrop dismissal when closable is false', () => {
    host.closable.set(false);
    host.visible.set(true);
    fixture.detectChanges();

    expect(getCloseButton()).toBeNull();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    expect(host.visible()).toBe(true);

    getBackdrop()?.click();
    fixture.detectChanges();
    expect(host.visible()).toBe(true);
  });

  it('should close on Escape and emit escape reason when closable is true', () => {
    host.visible.set(true);
    fixture.detectChanges();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();

    expect(host.visible()).toBe(false);
    vi.advanceTimersByTime(240);
    fixture.detectChanges();

    expect(getPanel()).toBeNull();
    expect(host.closeReasons).toEqual(['escape']);
  });

  it('should apply root and panel classes for all supported screen positions', () => {
    const positions: IvDrawerPosition[] = ['left', 'right', 'top', 'bottom', 'start', 'end'];

    host.visible.set(true);
    for (const currentPosition of positions) {
      host.position.set(currentPosition);
      fixture.detectChanges();
      expect(getRoot()?.classList.contains(`iv-drawer-overlay-root--pos-${currentPosition}`)).toBe(
        true,
      );
      expect(getPanel()?.classList.contains(`iv-drawer-panel--pos-${currentPosition}`)).toBe(true);
    }
  });

  it('should apply size classes for xs, sm, md, lg, xl, and full', () => {
    const sizes: IvDrawerSize[] = ['xs', 'sm', 'md', 'lg', 'xl', 'full'];

    host.visible.set(true);
    for (const currentSize of sizes) {
      host.size.set(currentSize);
      fixture.detectChanges();
      expect(getPanel()?.classList.contains(`iv-drawer-panel--size-${currentSize}`)).toBe(true);
    }
  });

  it('should apply variant classes for default, floating, and flush', () => {
    const variants: IvDrawerVariant[] = ['default', 'floating', 'flush'];

    host.visible.set(true);
    for (const currentVariant of variants) {
      host.variant.set(currentVariant);
      fixture.detectChanges();
      expect(getRoot()?.classList.contains(`iv-drawer-overlay-root--variant-${currentVariant}`)).toBe(
        true,
      );
      expect(getPanel()?.classList.contains(`iv-drawer-panel--variant-${currentVariant}`)).toBe(
        true,
      );
    }
  });

  it('should toggle handle visibility based on showHandle input', () => {
    host.visible.set(true);
    fixture.detectChanges();
    expect(getHandle()).toBeNull();

    host.showHandle.set(true);
    fixture.detectChanges();
    expect(getHandle()).not.toBeNull();
  });

  it('should omit backdrop and aria-modal attribute when backdrop is false', () => {
    host.visible.set(true);
    fixture.detectChanges();
    expect(getBackdrop()).not.toBeNull();
    expect(getPanel()?.getAttribute('aria-modal')).toBe('true');

    host.backdrop.set(false);
    fixture.detectChanges();

    expect(getBackdrop()).toBeNull();
    expect(getPanel()?.getAttribute('aria-modal')).toBeNull();
  });

  it('should respect custom closeDuration and styleClass', () => {
    host.closeDuration.set(120);
    host.styleClass.set('custom-drawer');
    host.visible.set(true);
    fixture.detectChanges();

    expect(getPanel()?.classList.contains('custom-drawer')).toBe(true);

    host.visible.set(false);
    fixture.detectChanges();

    vi.advanceTimersByTime(119);
    fixture.detectChanges();
    expect(getPanel()).not.toBeNull();

    vi.advanceTimersByTime(1);
    fixture.detectChanges();
    expect(getPanel()).toBeNull();
  });

  it('should strip outer overlay panel chrome so iv-drawer-surface owns styling', () => {
    host.visible.set(true);
    fixture.detectChanges();

    const panel = getPanel()!;
    const panelStyle = getComputedStyle(panel);

    expect(panelStyle.paddingTop).toBe('0px');
    expect(panelStyle.paddingRight).toBe('0px');
    expect(panelStyle.paddingBottom).toBe('0px');
    expect(panelStyle.paddingLeft).toBe('0px');
    expect(panelStyle.backgroundColor).toBe('rgba(0, 0, 0, 0)');
    expect(panelStyle.boxShadow).toBe('none');
    expect(panelStyle.overflow).toBe('visible');
  });
});
