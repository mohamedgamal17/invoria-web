import { Component, signal, viewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IvOverlayComponent, type IvOverlayCloseReason } from '../../overlay/overlay/index';

@Component({
  standalone: true,
  imports: [IvOverlayComponent],
  template: `
    <iv-overlay
      [(open)]="open"
      [backdrop]="true"
      [lockScroll]="true"
      role="dialog"
      [ariaModal]="true"
      [closeOnEscape]="closeOnEscape()"
      [closeOnOutsideClick]="closeOnOutsideClick()"
      [closeOnBackdropClick]="closeOnBackdropClick()"
      [animated]="false"
      (beforeOpen)="onEvent('beforeOpen')"
      (opened)="onEvent('opened')"
      (beforeClose)="onBeforeClose($event)"
      (closed)="onClosed($event)"
      (visibleChange)="onVisibleChange($event)"
      (outsideClick)="onOutsideClick($event)"
      (backdropClick)="onBackdropClick($event)"
      (escapeKeyClose)="onEscapeKeyClose($event)"
    >
      <div data-testid="overlay-content">Content</div>
    </iv-overlay>
  `,
})
class OverlayEventsHostComponent {
  readonly open = signal(false);
  readonly closeOnEscape = signal(true);
  readonly closeOnOutsideClick = signal(true);
  readonly closeOnBackdropClick = signal(true);

  readonly overlayRef = viewChild.required(IvOverlayComponent);

  readonly events: string[] = [];
  readonly closeReasons: IvOverlayCloseReason[] = [];
  readonly visibleStates: boolean[] = [];
  readonly receivedDomEvents: Event[] = [];
  vetoNext = false;

  onEvent(name: string): void {
    this.events.push(name);
  }

  onBeforeClose(reason: IvOverlayCloseReason): void {
    this.events.push('beforeClose');
    this.closeReasons.push(reason);
  }

  onClosed(reason: IvOverlayCloseReason): void {
    this.events.push('closed');
    this.closeReasons.push(reason);
  }

  onVisibleChange(visible: boolean): void {
    this.events.push(`visibleChange:${visible}`);
    this.visibleStates.push(visible);
  }

  onOutsideClick(event: PointerEvent): void {
    this.events.push('outsideClick');
    this.receivedDomEvents.push(event);
    if (this.vetoNext) {
      event.preventDefault();
    }
  }

  onBackdropClick(event: MouseEvent): void {
    this.events.push('backdropClick');
    this.receivedDomEvents.push(event);
    if (this.vetoNext) {
      event.preventDefault();
    }
  }

  onEscapeKeyClose(event: KeyboardEvent): void {
    this.events.push('escapeKeyClose');
    this.receivedDomEvents.push(event);
    if (this.vetoNext) {
      event.preventDefault();
    }
  }
}

describe('IvBaseOverlayComponent lifecycle events', () => {
  let fixture: ComponentFixture<OverlayEventsHostComponent>;
  let host: OverlayEventsHostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OverlayEventsHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(OverlayEventsHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    host.open.set(false);
    fixture.detectChanges();
    document.querySelectorAll('.iv-overlay-root').forEach((element) => element.remove());
  });

  it('emits beforeOpen, opened, and visibleChange(true) on open', () => {
    host.open.set(true);
    fixture.detectChanges();

    expect(host.events).toContain('beforeOpen');
    expect(host.events).toContain('opened');
    expect(host.events).toContain('visibleChange:true');

    const beforeOpenIdx = host.events.indexOf('beforeOpen');
    const openedIdx = host.events.indexOf('opened');
    expect(beforeOpenIdx).toBeLessThan(openedIdx);
  });

  it('emits beforeClose, closed, and visibleChange(false) on programmatic close', () => {
    host.open.set(true);
    fixture.detectChanges();
    host.events.length = 0;

    host.open.set(false);
    fixture.detectChanges();

    expect(host.events).toContain('beforeClose');
    expect(host.events).toContain('closed');
    expect(host.events).toContain('visibleChange:false');
  });

  it('emits escapeKeyClose with KeyboardEvent on Escape press', () => {
    host.open.set(true);
    fixture.detectChanges();
    host.events.length = 0;

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    fixture.detectChanges();

    expect(host.events).toContain('escapeKeyClose');
    expect(host.receivedDomEvents.length).toBeGreaterThan(0);
    expect(host.receivedDomEvents[0]).toBeInstanceOf(KeyboardEvent);
  });

  it('vetoes Escape close when consumer calls preventDefault', () => {
    host.open.set(true);
    fixture.detectChanges();
    host.events.length = 0;
    host.vetoNext = true;

    document.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }),
    );
    fixture.detectChanges();

    expect(host.events).toContain('escapeKeyClose');
    expect(host.events).not.toContain('closed');
    expect(host.open()).toBe(true);
  });

  it('emits backdropClick with MouseEvent on backdrop click', () => {
    host.open.set(true);
    fixture.detectChanges();
    host.events.length = 0;

    const backdrop = document.querySelector('.iv-overlay-backdrop') as HTMLElement;
    expect(backdrop).not.toBeNull();
    backdrop.click();
    fixture.detectChanges();

    expect(host.events).toContain('backdropClick');
  });

  it('vetoes backdrop close when consumer calls preventDefault', () => {
    host.open.set(true);
    fixture.detectChanges();
    host.events.length = 0;
    host.vetoNext = true;

    const backdrop = document.querySelector('.iv-overlay-backdrop') as HTMLElement;
    backdrop.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
    fixture.detectChanges();

    expect(host.events).toContain('backdropClick');
    expect(host.events).not.toContain('closed');
    expect(host.open()).toBe(true);
  });
});
