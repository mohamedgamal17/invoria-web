import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  IV_DIALOG_COMPONENTS,
  type IvDialogCloseReason,
  type IvDialogPosition,
  type IvDialogSize,
} from '../index';

function createPointerEvent(
  eventType: string,
  options: { clientX?: number; clientY?: number; button?: number; pointerType?: string } = {},
): PointerEvent {
  if (typeof PointerEvent !== 'undefined') {
    return new PointerEvent(eventType, {
      bubbles: true,
      cancelable: true,
      clientX: options.clientX ?? 0,
      clientY: options.clientY ?? 0,
      button: options.button ?? 0,
      pointerType: options.pointerType ?? 'mouse',
    });
  }
  const fallbackEvent = new MouseEvent(eventType, {
    bubbles: true,
    cancelable: true,
    clientX: options.clientX ?? 0,
    clientY: options.clientY ?? 0,
    button: options.button ?? 0,
  });
  Object.defineProperty(fallbackEvent, 'pointerType', {
    value: options.pointerType ?? 'mouse',
  });
  return fallbackEvent as unknown as PointerEvent;
}

@Component({
  standalone: true,
  imports: [...IV_DIALOG_COMPONENTS],
  template: `
    <iv-dialog
      [(visible)]="visible"
      [position]="position()"
      [size]="size()"
      [closable]="closable()"
      [draggable]="draggable()"
      [resizable]="resizable()"
      [ariaLabel]="ariaLabel()"
      [styleClass]="styleClass()"
      (opened)="onOpened()"
      (closed)="onClosed($event)"
    >
      <iv-dialog-header>
        <iv-dialog-title>{{ header() }}</iv-dialog-title>
      </iv-dialog-header>
      <div data-testid="dialog-body">Dialog Content</div>
      <div ivDialogFooter data-testid="dialog-footer">Footer Actions</div>
    </iv-dialog>
  `,
})
class TestDialogHostComponent {
  readonly visible = signal(false);
  readonly position = signal<IvDialogPosition>('center');
  readonly size = signal<IvDialogSize>('md');
  readonly header = signal('Edit Item');
  readonly closable = signal(true);
  readonly draggable = signal(false);
  readonly resizable = signal(false);
  readonly ariaLabel = signal('');
  readonly styleClass = signal('');

  openCount = 0;
  readonly closeReasons: IvDialogCloseReason[] = [];

  onOpened(): void {
    this.openCount += 1;
  }

  onClosed(reason: IvDialogCloseReason): void {
    this.closeReasons.push(reason);
  }
}

describe('IvDialogComponent', () => {
  let fixture: ComponentFixture<TestDialogHostComponent>;
  let host: TestDialogHostComponent;

  beforeEach(async () => {
    vi.useFakeTimers();
    await TestBed.configureTestingModule({
      imports: [TestDialogHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TestDialogHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    host.visible.set(false);
    fixture.detectChanges();
    vi.advanceTimersByTime(150);
    vi.useRealTimers();
    document.querySelectorAll('.iv-overlay-root').forEach((element) => element.remove());
  });

  function getPanel(): HTMLElement | null {
    return document.querySelector('.iv-dialog-panel');
  }

  function getSurface(): HTMLElement | null {
    return document.querySelector('.iv-dialog-surface');
  }

  function getHeader(): HTMLElement | null {
    return document.querySelector('.iv-dialog-header');
  }

  function getCloseButton(): HTMLButtonElement | null {
    return document.querySelector('.iv-dialog-close');
  }

  function getResizeHandle(): HTMLElement | null {
    return document.querySelector('.iv-dialog-resize-handle');
  }

  it('should not render dialog when visible is false and open when true', () => {
    expect(getPanel()).toBeNull();

    host.visible.set(true);
    fixture.detectChanges();

    expect(getPanel()).not.toBeNull();
    expect(host.openCount).toBe(1);
    expect(document.querySelector('[data-testid="dialog-body"]')?.textContent).toContain(
      'Dialog Content',
    );
    expect(document.querySelector('[data-testid="dialog-footer"]')?.textContent).toContain(
      'Footer Actions',
    );
  });

  it('should render optional header text and close button when closable is true', () => {
    host.visible.set(true);
    fixture.detectChanges();

    expect(document.querySelector('.iv-dialog-title')?.textContent).toBe('Edit Item');
    expect(getCloseButton()).not.toBeNull();

    getCloseButton()?.click();
    fixture.detectChanges();

    expect(host.visible()).toBe(false);
    expect(document.querySelector('.iv-overlay-root--closing')).not.toBeNull();
    expect(host.closeReasons).toEqual([]);

    vi.advanceTimersByTime(150);
    fixture.detectChanges();

    expect(getPanel()).toBeNull();
    expect(host.closeReasons).toEqual(['close-button']);
  });

  it('should hide close button and block Escape/backdrop dismissal when closable is false', () => {
    host.closable.set(false);
    host.visible.set(true);
    fixture.detectChanges();

    expect(getCloseButton()).toBeNull();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();
    expect(host.visible()).toBe(true);

    const backdrop = document.querySelector('.iv-overlay-backdrop') as HTMLElement | null;
    backdrop?.click();
    fixture.detectChanges();
    expect(host.visible()).toBe(true);
  });

  it('should apply position classes for all supported positions', () => {
    const positions: IvDialogPosition[] = [
      'center',
      'top',
      'bottom',
      'left',
      'right',
      'top-left',
      'top-right',
      'bottom-left',
      'bottom-right',
    ];

    host.visible.set(true);
    for (const currentPosition of positions) {
      host.position.set(currentPosition);
      fixture.detectChanges();
      expect(getPanel()?.classList.contains(`iv-dialog-panel--pos-${currentPosition}`)).toBe(true);
    }
  });

  it('should apply size classes for xs, sm, md, lg, and xl', () => {
    const sizes: IvDialogSize[] = ['xs', 'sm', 'md', 'lg', 'xl'];

    host.visible.set(true);
    for (const currentSize of sizes) {
      host.size.set(currentSize);
      fixture.detectChanges();
      expect(getPanel()?.classList.contains(`iv-dialog-panel--size-${currentSize}`)).toBe(true);
    }
  });

  it('should drag the dialog surface when draggable is true and reset on close', () => {
    host.draggable.set(true);
    host.visible.set(true);
    fixture.detectChanges();

    const surface = getSurface()!;
    const headerElement = getHeader()!;
    vi.spyOn(surface, 'getBoundingClientRect').mockReturnValue({
      left: 200,
      top: 200,
      right: 600,
      bottom: 500,
      width: 400,
      height: 300,
      x: 200,
      y: 200,
      toJSON: () => ({}),
    });

    headerElement.dispatchEvent(createPointerEvent('pointerdown', { clientX: 250, clientY: 220 }));
    fixture.detectChanges();
    expect(surface.classList.contains('iv-dialog-surface--dragging')).toBe(true);

    document.dispatchEvent(createPointerEvent('pointermove', { clientX: 300, clientY: 260 }));
    fixture.detectChanges();
    expect(surface.style.transform).toBe('translate3d(50px, 40px, 0)');

    document.dispatchEvent(createPointerEvent('pointerup'));
    fixture.detectChanges();
    expect(surface.classList.contains('iv-dialog-surface--dragging')).toBe(false);

    host.visible.set(false);
    fixture.detectChanges();
    host.visible.set(true);
    fixture.detectChanges();
    expect(getSurface()?.style.transform).toBe('');
  });

  it('should not start dragging when draggable is false or when clicking close button', () => {
    host.draggable.set(false);
    host.visible.set(true);
    fixture.detectChanges();

    getHeader()?.dispatchEvent(createPointerEvent('pointerdown', { clientX: 100, clientY: 100 }));
    document.dispatchEvent(createPointerEvent('pointermove', { clientX: 150, clientY: 150 }));
    fixture.detectChanges();
    expect(getSurface()?.style.transform).toBe('');

    host.draggable.set(true);
    fixture.detectChanges();
    getCloseButton()?.dispatchEvent(
      createPointerEvent('pointerdown', { clientX: 100, clientY: 100 }),
    );
    document.dispatchEvent(createPointerEvent('pointermove', { clientX: 150, clientY: 150 }));
    fixture.detectChanges();
    expect(getSurface()?.style.transform).toBe('');
  });

  it('should resize the dialog surface when resizable is true and clamp to bounds', () => {
    host.visible.set(true);
    fixture.detectChanges();
    expect(getResizeHandle()).toBeNull();

    host.resizable.set(true);
    fixture.detectChanges();
    const resizeHandle = getResizeHandle();
    expect(resizeHandle).not.toBeNull();

    const surface = getSurface()!;
    vi.spyOn(surface, 'getBoundingClientRect').mockReturnValue({
      left: 100,
      top: 100,
      right: 500,
      bottom: 400,
      width: 400,
      height: 300,
      x: 100,
      y: 100,
      toJSON: () => ({}),
    });

    resizeHandle!.dispatchEvent(createPointerEvent('pointerdown', { clientX: 500, clientY: 400 }));
    document.dispatchEvent(createPointerEvent('pointermove', { clientX: 620, clientY: 480 }));
    fixture.detectChanges();

    expect(surface.style.width).toBe('520px');
    expect(surface.style.height).toBe('380px');

    document.dispatchEvent(createPointerEvent('pointermove', { clientX: 0, clientY: 0 }));
    fixture.detectChanges();
    expect(surface.style.width).toBe('280px');
    expect(surface.style.height).toBe('160px');

    document.dispatchEvent(createPointerEvent('pointerup'));
    fixture.detectChanges();
    expect(surface.classList.contains('iv-dialog-surface--resizing')).toBe(false);
  });

  it('should preserve drag offset during close animation and reset after close completes', () => {
    host.draggable.set(true);
    host.visible.set(true);
    fixture.detectChanges();

    const surface = getSurface()!;
    const headerElement = getHeader()!;
    vi.spyOn(surface, 'getBoundingClientRect').mockReturnValue({
      left: 200,
      top: 200,
      right: 600,
      bottom: 500,
      width: 400,
      height: 300,
      x: 200,
      y: 200,
      toJSON: () => ({}),
    });

    headerElement.dispatchEvent(createPointerEvent('pointerdown', { clientX: 250, clientY: 220 }));
    document.dispatchEvent(createPointerEvent('pointermove', { clientX: 290, clientY: 250 }));
    document.dispatchEvent(createPointerEvent('pointerup'));
    fixture.detectChanges();

    expect(surface.style.transform).toBe('translate3d(40px, 30px, 0)');

    host.visible.set(false);
    fixture.detectChanges();
    expect(document.querySelector('.iv-overlay-root--closing')).not.toBeNull();
    expect(getSurface()?.style.transform).toBe('translate3d(40px, 30px, 0)');

    vi.advanceTimersByTime(150);
    fixture.detectChanges();
    expect(getPanel()).toBeNull();

    host.visible.set(true);
    fixture.detectChanges();
    expect(getSurface()?.style.transform).toBe('');
  });

  it('should render iv-card with iv-dialog-card inside iv-dialog-surface', () => {
    host.visible.set(true);
    fixture.detectChanges();

    const surface = getSurface();
    const cardHost = surface?.querySelector(':scope > iv-card');
    const cardSection = cardHost?.querySelector('.iv-card.iv-dialog-card');

    expect(cardHost).not.toBeNull();
    expect(cardSection).not.toBeNull();
  });

  it('should strip outer overlay panel chrome so iv-card fills the dialog as one surface', () => {
    host.visible.set(true);
    fixture.detectChanges();

    const panel = getPanel()!;
    const cardSection = document.querySelector('.iv-card.iv-dialog-card') as HTMLElement;
    const panelStyle = getComputedStyle(panel);
    const cardStyle = getComputedStyle(cardSection);

    expect(panelStyle.paddingTop).toBe('0px');
    expect(panelStyle.paddingRight).toBe('0px');
    expect(panelStyle.paddingBottom).toBe('0px');
    expect(panelStyle.paddingLeft).toBe('0px');
    expect(panelStyle.backgroundColor).toBe('rgba(0, 0, 0, 0)');
    expect(panelStyle.boxShadow).toBe('none');
    expect(panelStyle.overflow).toBe('visible');

    expect(cardStyle.width).toBe('100%');
    expect(cardStyle.height).toBe('100%');
    expect(cardStyle.gap).toBe('0px');
  });
});
