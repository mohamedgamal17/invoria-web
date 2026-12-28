import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { computeAnchoredPosition } from './overlay-position';
import {
  IvOverlayComponent,
  type IvOverlayAnchor,
  type IvOverlayCloseReason,
  type IvOverlayLayer,
  type IvOverlayOffset,
  type IvOverlayPlacement,
} from './index';

@Component({
  standalone: true,
  imports: [IvOverlayComponent],
  template: `
    <button #triggerBtn type="button" data-testid="anchor-btn">Trigger</button>
    <button #altTriggerBtn type="button" data-testid="alt-anchor-btn">Alt Trigger</button>
    <button type="button" data-testid="outside-btn">Outside</button>

    <iv-overlay
      #overlayRef
      [(open)]="isOpen"
      [placement]="placement()"
      [offset]="offset()"
      [anchor]="anchor()"
      [closeOnOutsideClick]="closeOnOutsideClick()"
      [closeOnEscape]="closeOnEscape()"
      [backdrop]="backdrop()"
      [lockScroll]="lockScroll()"
      [role]="role()"
      [ariaModal]="ariaModal()"
      [autoFocus]="autoFocus()"
      [matchAnchorWidth]="matchAnchorWidth()"
      [ariaLabel]="ariaLabel()"
      [rootStyleClass]="rootStyleClass()"
      [styleClass]="styleClass()"
      [interactive]="interactive()"
      [restoreFocus]="restoreFocus()"
      [trackViewport]="trackViewport()"
      [unstyled]="unstyled()"
      [layer]="layer()"
      (opened)="onOpened()"
      (closed)="onClosed($event)"
    >
      <div data-testid="overlay-content">Overlay Body</div>
    </iv-overlay>
  `,
})
class TestHostComponent {
  readonly triggerElement = viewChild<ElementRef<HTMLElement>>('triggerBtn');
  readonly altTriggerElement = viewChild<ElementRef<HTMLElement>>('altTriggerBtn');
  readonly overlayRef = viewChild.required<IvOverlayComponent>('overlayRef');
  readonly isOpen = signal(false);
  readonly anchor = signal<IvOverlayAnchor | null | undefined>(null);
  readonly placement = signal<IvOverlayPlacement>('bottom-start');
  readonly offset = signal<IvOverlayOffset>(8);
  readonly closeOnOutsideClick = signal(true);
  readonly closeOnEscape = signal(true);
  readonly backdrop = signal<boolean>(false);
  readonly lockScroll = signal<boolean>(false);
  readonly role = signal<string>('region');
  readonly ariaModal = signal<boolean>(false);
  readonly autoFocus = signal<boolean>(false);
  readonly matchAnchorWidth = signal(false);
  readonly ariaLabel = signal('Test Overlay');
  readonly rootStyleClass = signal('');
  readonly styleClass = signal('');
  readonly interactive = signal(true);
  readonly restoreFocus = signal(true);
  readonly trackViewport = signal(true);
  readonly unstyled = signal(false);
  readonly layer = signal<IvOverlayLayer>('default');

  openCount = 0;
  readonly closeReasons: IvOverlayCloseReason[] = [];

  onOpened(): void {
    this.openCount += 1;
  }

  onClosed(reason: IvOverlayCloseReason): void {
    this.closeReasons.push(reason);
  }
}

@Component({
  standalone: true,
  imports: [IvOverlayComponent],
  template: `
    <iv-overlay
      [(open)]="parentOpen"
      [backdrop]="true"
      [lockScroll]="true"
      role="dialog"
      [ariaModal]="true"
      ariaLabel="Parent Modal"
    >
      <div>Parent</div>
      <iv-overlay
        [(open)]="childOpen"
        [backdrop]="true"
        [lockScroll]="true"
        role="dialog"
        [ariaModal]="true"
        ariaLabel="Child Modal"
      >
        <div>Child</div>
      </iv-overlay>
    </iv-overlay>
  `,
})
class NestedHostComponent {
  readonly parentOpen = signal(false);
  readonly childOpen = signal(false);
}

describe('computeAnchoredPosition', () => {
  const anchorRect = {
    top: 200,
    left: 300,
    right: 420,
    bottom: 240,
    width: 120,
    height: 40,
  };
  const panelSize = { width: 180, height: 100 };
  const viewportSize = { width: 1024, height: 768 };

  it('positions bottom-start with numeric offset', () => {
    const result = computeAnchoredPosition({
      anchorRect,
      panelSize,
      viewportSize,
      placement: 'bottom-start',
      offset: 8,
    });

    expect(result).toEqual({
      top: 248,
      left: 300,
      placement: 'bottom-start',
    });
  });

  it('positions top-end with axis offsets', () => {
    const result = computeAnchoredPosition({
      anchorRect,
      panelSize,
      viewportSize,
      placement: 'top-end',
      offset: { mainAxis: 12, crossAxis: -4 },
    });

    expect(result).toEqual({
      top: 88,
      left: 236,
      placement: 'top-end',
    });
  });

  it('positions left and right centered', () => {
    const leftResult = computeAnchoredPosition({
      anchorRect,
      panelSize,
      viewportSize,
      placement: 'left',
      offset: 10,
    });
    expect(leftResult).toEqual({
      top: 170,
      left: 110,
      placement: 'left',
    });

    const rightResult = computeAnchoredPosition({
      anchorRect,
      panelSize,
      viewportSize,
      placement: 'right',
      offset: 10,
    });
    expect(rightResult).toEqual({
      top: 170,
      left: 430,
      placement: 'right',
    });
  });

  it('flips from bottom to top when near viewport bottom', () => {
    const bottomEdgeAnchor = {
      top: 700,
      left: 200,
      right: 320,
      bottom: 740,
      width: 120,
      height: 40,
    };

    const result = computeAnchoredPosition({
      anchorRect: bottomEdgeAnchor,
      panelSize,
      viewportSize,
      placement: 'bottom-start',
      offset: 8,
    });

    expect(result.placement).toBe('top-start');
    expect(result.top).toBe(592);
    expect(result.left).toBe(200);
  });

  it('clamps cross-axis coordinates within viewport padding', () => {
    const rightEdgeAnchor = {
      top: 200,
      left: 950,
      right: 1010,
      bottom: 240,
      width: 60,
      height: 40,
    };

    const result = computeAnchoredPosition({
      anchorRect: rightEdgeAnchor,
      panelSize,
      viewportSize,
      placement: 'bottom-start',
      offset: 8,
      viewportPadding: 8,
    });

    expect(result.left).toBe(1024 - 180 - 8);
  });
});

describe('IvOverlayComponent', () => {
  let fixture: ComponentFixture<TestHostComponent>;
  let host: TestHostComponent;

  beforeEach(async () => {
    vi.useFakeTimers();
    await TestBed.configureTestingModule({
      imports: [TestHostComponent, NestedHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
    vi.useRealTimers();
    document.body.style.overflow = '';
    document.querySelectorAll('.iv-overlay-root').forEach((element) => element.remove());
  });

  it('does not render overlay root while closed', () => {
    expect(document.body.querySelector('.iv-overlay-root')).toBeNull();
  });

  it('portals to document.body when opened and cleans up when closed', () => {
    host.isOpen.set(true);
    fixture.detectChanges();

    const root = document.body.querySelector('.iv-overlay-root');
    expect(root).not.toBeNull();
    expect(root?.parentElement).toBe(document.body);
    expect(host.openCount).toBe(1);

    host.isOpen.set(false);
    fixture.detectChanges();

    const closingRoot = document.body.querySelector('.iv-overlay-root');
    expect(closingRoot).not.toBeNull();
    expect(closingRoot?.classList.contains('iv-overlay-root--closing')).toBe(true);
    expect(closingRoot?.getAttribute('data-state')).toBe('closing');
    expect(host.closeReasons).toEqual([]);

    vi.advanceTimersByTime(150);
    fixture.detectChanges();

    expect(document.body.querySelector('.iv-overlay-root')).toBeNull();
    expect(host.closeReasons).toEqual(['programmatic']);
  });

  it('cancels close animation if reopened before closeDuration completes', () => {
    host.isOpen.set(true);
    fixture.detectChanges();

    host.isOpen.set(false);
    fixture.detectChanges();
    expect(document.body.querySelector('.iv-overlay-root--closing')).not.toBeNull();

    vi.advanceTimersByTime(75);
    host.isOpen.set(true);
    fixture.detectChanges();

    const root = document.body.querySelector('.iv-overlay-root');
    expect(root).not.toBeNull();
    expect(root?.classList.contains('iv-overlay-root--closing')).toBe(false);
    expect(root?.getAttribute('data-state')).toBe('open');
    expect(host.closeReasons).toEqual([]);

    vi.advanceTimersByTime(150);
    fixture.detectChanges();
    expect(document.body.querySelector('.iv-overlay-root')).not.toBeNull();
    expect(host.closeReasons).toEqual([]);
  });

  it('defaults to non-modal surface without backdrop, scroll lock, or inline anchor styles', () => {
    host.isOpen.set(true);
    fixture.detectChanges();

    const backdrop = document.body.querySelector('.iv-overlay-backdrop');
    const panel = document.body.querySelector('.iv-overlay-panel') as HTMLElement;

    expect(backdrop).toBeNull();
    expect(panel.classList.contains('iv-overlay-panel--anchored')).toBe(false);
    expect(panel.getAttribute('role')).toBe('region');
    expect(panel.getAttribute('aria-modal')).toBeNull();
    expect(panel.style.top).toBe('');
    expect(panel.style.left).toBe('');
    expect(panel.style.width).toBe('');
    expect(document.body.style.overflow).toBe('');
  });

  it('applies explicit backdrop, scroll lock, role, aria-modal, autoFocus, and rootStyleClass', () => {
    host.backdrop.set(true);
    host.lockScroll.set(true);
    host.role.set('dialog');
    host.ariaModal.set(true);
    host.autoFocus.set(true);
    host.rootStyleClass.set('custom-modal-root');
    host.styleClass.set('custom-modal-panel');
    host.isOpen.set(true);
    fixture.detectChanges();

    const root = document.body.querySelector('.iv-overlay-root');
    const backdrop = document.body.querySelector('.iv-overlay-backdrop');
    const panel = document.body.querySelector('.iv-overlay-panel');

    expect(root?.classList.contains('custom-modal-root')).toBe(true);
    expect(backdrop).not.toBeNull();
    expect(panel?.classList.contains('custom-modal-panel')).toBe(true);
    expect(panel?.getAttribute('role')).toBe('dialog');
    expect(panel?.getAttribute('aria-modal')).toBe('true');
    expect(document.activeElement).toBe(panel);
    expect(document.body.style.overflow).toBe('hidden');

    host.isOpen.set(false);
    fixture.detectChanges();
    vi.advanceTimersByTime(150);
    fixture.detectChanges();
    expect(document.body.style.overflow).toBe('');
  });

  it('dismisses on backdrop click when closeOnOutsideClick is true and ignores when false', () => {
    host.backdrop.set(true);
    host.lockScroll.set(true);
    host.closeOnOutsideClick.set(false);
    host.isOpen.set(true);
    fixture.detectChanges();

    const backdrop = document.body.querySelector('.iv-overlay-backdrop') as HTMLElement;
    backdrop.click();
    fixture.detectChanges();
    expect(host.isOpen()).toBe(true);

    host.closeOnOutsideClick.set(true);
    fixture.detectChanges();
    backdrop.click();
    fixture.detectChanges();
    vi.advanceTimersByTime(150);
    fixture.detectChanges();

    expect(host.isOpen()).toBe(false);
    expect(host.closeReasons).toEqual(['backdrop']);
  });

  it('dismisses on Escape when closeOnEscape is true and ignores when false', () => {
    host.closeOnEscape.set(false);
    host.isOpen.set(true);
    fixture.detectChanges();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    expect(host.isOpen()).toBe(true);

    host.closeOnEscape.set(true);
    fixture.detectChanges();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    vi.advanceTimersByTime(150);
    fixture.detectChanges();

    expect(host.isOpen()).toBe(false);
    expect(host.closeReasons).toEqual(['escape']);
  });

  it('dismisses anchored overlay on outside click but not on anchor or panel click', async () => {
    host.anchor.set(host.triggerElement());
    host.isOpen.set(true);
    fixture.detectChanges();
    await Promise.resolve();

    const anchorButton = fixture.nativeElement.querySelector(
      '[data-testid="anchor-btn"]',
    ) as HTMLElement;
    const panelContent = document.body.querySelector(
      '[data-testid="overlay-content"]',
    ) as HTMLElement;
    const outsideButton = fixture.nativeElement.querySelector(
      '[data-testid="outside-btn"]',
    ) as HTMLElement;

    anchorButton.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    fixture.detectChanges();
    expect(host.isOpen()).toBe(true);

    panelContent.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    fixture.detectChanges();
    expect(host.isOpen()).toBe(true);

    outsideButton.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    fixture.detectChanges();
    vi.advanceTimersByTime(150);
    fixture.detectChanges();
    expect(host.isOpen()).toBe(false);
    expect(host.closeReasons).toEqual(['outside-click']);
  });

  it('supports imperative show, hide, and toggle with target anchor override', () => {
    const altAnchor = host.altTriggerElement()!.nativeElement;
    vi.spyOn(altAnchor, 'getBoundingClientRect').mockReturnValue({
      top: 120,
      left: 80,
      right: 260,
      bottom: 160,
      width: 180,
      height: 40,
      x: 80,
      y: 120,
      toJSON: () => ({}),
    });

    host.overlayRef().show(altAnchor);
    fixture.detectChanges();

    const panel = document.body.querySelector('.iv-overlay-panel') as HTMLElement;
    expect(host.isOpen()).toBe(true);
    expect(panel.classList.contains('iv-overlay-panel--anchored')).toBe(true);
    expect(panel.style.left).toBe('80px');

    host.overlayRef().hide();
    fixture.detectChanges();
    vi.advanceTimersByTime(150);
    fixture.detectChanges();
    expect(host.isOpen()).toBe(false);

    host.overlayRef().toggle(altAnchor);
    fixture.detectChanges();
    expect(host.isOpen()).toBe(true);
  });

  it('matches anchor width when matchAnchorWidth is true', () => {
    const anchorElement = host.triggerElement()?.nativeElement;
    expect(anchorElement).toBeTruthy();

    vi.spyOn(anchorElement!, 'getBoundingClientRect').mockReturnValue({
      top: 100,
      left: 50,
      right: 250,
      bottom: 136,
      width: 200,
      height: 36,
      x: 50,
      y: 100,
      toJSON: () => ({}),
    });

    host.anchor.set(anchorElement);
    host.matchAnchorWidth.set(true);
    host.isOpen.set(true);
    fixture.detectChanges();

    const panel = document.body.querySelector('.iv-overlay-panel') as HTMLElement;
    expect(panel.style.width).toBe('200px');
  });

  it('closes only topmost overlay on Escape and preserves scroll lock until all close', () => {
    const nestedFixture = TestBed.createComponent(NestedHostComponent);
    const nestedHost = nestedFixture.componentInstance;
    nestedFixture.detectChanges();

    nestedHost.parentOpen.set(true);
    nestedFixture.detectChanges();
    nestedHost.childOpen.set(true);
    nestedFixture.detectChanges();

    expect(document.body.style.overflow).toBe('hidden');

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    nestedFixture.detectChanges();

    expect(nestedHost.childOpen()).toBe(false);
    expect(nestedHost.parentOpen()).toBe(true);
    expect(document.body.style.overflow).toBe('hidden');

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    nestedFixture.detectChanges();
    vi.advanceTimersByTime(150);
    nestedFixture.detectChanges();

    expect(nestedHost.parentOpen()).toBe(false);
    expect(document.body.style.overflow).toBe('');

    nestedFixture.destroy();
  });

  it('uses untransformed offsetHeight when computing upward anchored position', () => {
    const anchorElement = host.triggerElement()?.nativeElement;
    expect(anchorElement).toBeTruthy();

    vi.spyOn(anchorElement!, 'getBoundingClientRect').mockReturnValue({
      top: 400,
      left: 50,
      right: 250,
      bottom: 436,
      width: 200,
      height: 36,
      x: 50,
      y: 400,
      toJSON: () => ({}),
    });

    host.anchor.set(anchorElement);
    host.placement.set('top-start');
    host.isOpen.set(true);
    fixture.detectChanges();

    const panel = document.body.querySelector('.iv-overlay-panel') as HTMLElement;
    Object.defineProperty(panel, 'offsetHeight', { configurable: true, value: 200 });
    Object.defineProperty(panel, 'offsetWidth', { configurable: true, value: 200 });
    vi.spyOn(panel, 'getBoundingClientRect').mockReturnValue({
      top: 0,
      left: 0,
      right: 194,
      bottom: 194,
      width: 194,
      height: 194,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    });

    window.dispatchEvent(new Event('resize'));
    vi.runAllTimers();
    fixture.detectChanges();

    // anchor top (400) - offsetHeight (200) - default offset (8) = 192
    expect(panel.style.top).toBe('192px');
  });

  it('applies non-interactive, unstyled, and semantic layer modifiers', () => {
    host.interactive.set(false);
    host.unstyled.set(true);
    host.layer.set('tooltip');
    host.isOpen.set(true);
    fixture.detectChanges();

    const root = document.body.querySelector('.iv-overlay-root') as HTMLElement;
    const panel = document.body.querySelector('.iv-overlay-panel') as HTMLElement;

    expect(root.classList.contains('iv-overlay-root--layer-tooltip')).toBe(true);
    expect(panel.classList.contains('iv-overlay-panel--non-interactive')).toBe(true);
    expect(panel.classList.contains('iv-overlay-panel--unstyled')).toBe(true);
    expect(panel.getAttribute('tabindex')).toBeNull();
  });

  it('skips restoring focus when restoreFocus is false', () => {
    const triggerButton = host.triggerElement()?.nativeElement as HTMLButtonElement;
    const outsideButton = fixture.nativeElement.querySelector(
      '[data-testid="outside-btn"]',
    ) as HTMLButtonElement;

    triggerButton.focus();
    expect(document.activeElement).toBe(triggerButton);

    host.restoreFocus.set(false);
    host.isOpen.set(true);
    fixture.detectChanges();

    outsideButton.focus();
    host.isOpen.set(false);
    fixture.detectChanges();
    vi.advanceTimersByTime(150);
    fixture.detectChanges();

    expect(document.activeElement).toBe(outsideButton);
  });

  it('ignores viewport changes when trackViewport is false and repositions when enabled', () => {
    const anchorElement = host.triggerElement()?.nativeElement;
    expect(anchorElement).toBeTruthy();

    const anchorRect = {
      top: 100,
      left: 50,
      right: 250,
      bottom: 136,
      width: 200,
      height: 36,
      x: 50,
      y: 100,
      toJSON: () => ({}),
    };
    const anchorRectSpy = vi
      .spyOn(anchorElement!, 'getBoundingClientRect')
      .mockReturnValue(anchorRect);

    host.anchor.set(anchorElement);
    host.trackViewport.set(false);
    host.isOpen.set(true);
    fixture.detectChanges();
    vi.runAllTimers();
    fixture.detectChanges();

    const panel = document.body.querySelector('.iv-overlay-panel') as HTMLElement;
    expect(panel.style.top).toBe('144px');

    anchorRectSpy.mockReturnValue({ ...anchorRect, top: 200, bottom: 236, y: 200 });
    window.dispatchEvent(new Event('resize'));
    vi.runAllTimers();
    fixture.detectChanges();
    expect(panel.style.top).toBe('144px');

    host.trackViewport.set(true);
    fixture.detectChanges();
    window.dispatchEvent(new Event('resize'));
    vi.runAllTimers();
    fixture.detectChanges();
    expect(panel.style.top).toBe('244px');
  });

  it('ignores pointerdown and keydown dismissal when dismissal inputs are false', async () => {
    host.closeOnEscape.set(false);
    host.closeOnOutsideClick.set(false);
    host.isOpen.set(true);
    fixture.detectChanges();
    await Promise.resolve();

    const outsideButton = fixture.nativeElement.querySelector(
      '[data-testid="outside-btn"]',
    ) as HTMLElement;

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    outsideButton.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    fixture.detectChanges();

    expect(host.isOpen()).toBe(true);
    expect(host.closeReasons).toEqual([]);
  });
});
