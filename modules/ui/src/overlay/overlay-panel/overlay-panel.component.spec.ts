import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import type { IvOverlayCloseReason } from '../overlay/overlay.types';
import {
  IvOverlayPanelComponent,
  type IvOverlayPanelOffset,
  type IvOverlayPanelPlacement,
} from './index';

@Component({
  standalone: true,
  imports: [IvOverlayPanelComponent],
  template: `
    <button #anchorButton type="button" data-testid="anchor-btn">Anchor</button>
    <button #altButton type="button" data-testid="alt-btn">Alt Anchor</button>
    <button type="button" data-testid="outside-btn">Outside</button>

    <iv-overlay-panel
      #panelRef
      [(open)]="isOpen"
      [anchor]="anchorElement()"
      [placement]="placement()"
      [offset]="offset()"
      [header]="header()"
      [showCloseIcon]="showCloseIcon()"
      [closeOnOutsideClick]="closeOnOutsideClick()"
      [closeOnEscape]="closeOnEscape()"
      [matchAnchorWidth]="matchAnchorWidth()"
      [ariaLabel]="ariaLabel()"
      [styleClass]="styleClass()"
      [contentStyleClass]="contentStyleClass()"
      (opened)="onOpened()"
      (closed)="onClosed($event)"
    >
      <div data-testid="panel-body">Popover Body</div>
      <div footer data-testid="panel-footer">Popover Footer</div>
    </iv-overlay-panel>
  `,
})
class PanelHostComponent {
  readonly anchorButton = viewChild<ElementRef<HTMLElement>>('anchorButton');
  readonly altButton = viewChild<ElementRef<HTMLElement>>('altButton');
  readonly panelRef = viewChild.required<IvOverlayPanelComponent>('panelRef');

  readonly anchorElement = computedAnchor(this);
  readonly isOpen = signal(false);
  readonly placement = signal<IvOverlayPanelPlacement>('bottom-start');
  readonly offset = signal<IvOverlayPanelOffset>(8);
  readonly header = signal('');
  readonly showCloseIcon = signal(false);
  readonly closeOnOutsideClick = signal(true);
  readonly closeOnEscape = signal(true);
  readonly matchAnchorWidth = signal(false);
  readonly ariaLabel = signal('');
  readonly styleClass = signal('');
  readonly contentStyleClass = signal('');

  openCount = 0;
  readonly closeReasons: IvOverlayCloseReason[] = [];

  onOpened(): void {
    this.openCount += 1;
  }

  onClosed(reason: IvOverlayCloseReason): void {
    this.closeReasons.push(reason);
  }
}

function computedAnchor(host: PanelHostComponent): () => ElementRef<HTMLElement> | undefined {
  return () => host.anchorButton();
}

describe('IvOverlayPanelComponent', () => {
  let fixture: ComponentFixture<PanelHostComponent>;
  let host: PanelHostComponent;

  beforeEach(async () => {
    vi.useFakeTimers();
    await TestBed.configureTestingModule({
      imports: [PanelHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PanelHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    host.isOpen.set(false);
    fixture.detectChanges();
    vi.advanceTimersByTime(150);
    vi.useRealTimers();
  });

  it('does not render panel when closed', () => {
    const body = document.body.querySelector('[data-testid="panel-body"]');
    expect(body).toBeNull();
  });

  it('renders panel when open is set to true and emits opened', () => {
    host.isOpen.set(true);
    fixture.detectChanges();

    const body = document.body.querySelector('[data-testid="panel-body"]');
    expect(body).not.toBeNull();
    expect(body?.textContent).toContain('Popover Body');
    expect(host.openCount).toBe(1);
  });

  it('supports imperative show(), hide(), and toggle() methods', () => {
    const panel = host.panelRef();

    panel.show();
    fixture.detectChanges();
    expect(host.isOpen()).toBe(true);
    expect(document.body.querySelector('[data-testid="panel-body"]')).not.toBeNull();

    panel.hide();
    fixture.detectChanges();
    vi.advanceTimersByTime(150);
    fixture.detectChanges();
    expect(host.isOpen()).toBe(false);
    expect(host.closeReasons).toEqual(['programmatic']);

    panel.toggle();
    fixture.detectChanges();
    expect(host.isOpen()).toBe(true);

    panel.toggle();
    fixture.detectChanges();
    expect(host.isOpen()).toBe(false);
  });

  it('allows overriding anchor dynamically via show(targetAnchor)', () => {
    const altEl = host.altButton()?.nativeElement;
    expect(altEl).toBeTruthy();

    host.panelRef().show(altEl);
    fixture.detectChanges();

    expect(host.isOpen()).toBe(true);
    expect(document.body.querySelector('[data-testid="panel-body"]')).not.toBeNull();
  });

  it('renders header text and close icon when configured, and closes on click', () => {
    host.header.set('Filters');
    host.showCloseIcon.set(true);
    host.isOpen.set(true);
    fixture.detectChanges();

    const title = document.body.querySelector('.iv-overlay-panel-title');
    expect(title?.textContent).toContain('Filters');

    const closeButton = document.body.querySelector('.iv-overlay-panel-close') as HTMLButtonElement;
    expect(closeButton).not.toBeNull();
    closeButton.click();
    fixture.detectChanges();
    vi.advanceTimersByTime(150);
    fixture.detectChanges();

    expect(host.isOpen()).toBe(false);
    expect(host.closeReasons).toEqual(['programmatic']);
  });

  it('renders projected footer content', () => {
    host.isOpen.set(true);
    fixture.detectChanges();

    const footer = document.body.querySelector('[data-testid="panel-footer"]');
    expect(footer).not.toBeNull();
    expect(footer?.textContent).toContain('Popover Footer');
  });

  it('closes on Escape key and emits escape close reason', () => {
    host.isOpen.set(true);
    fixture.detectChanges();

    const event = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true });
    document.dispatchEvent(event);
    fixture.detectChanges();
    vi.advanceTimersByTime(150);
    fixture.detectChanges();

    expect(host.isOpen()).toBe(false);
    expect(host.closeReasons).toEqual(['escape']);
  });

  it('applies custom styleClass and contentStyleClass', () => {
    host.styleClass.set('custom-panel-class');
    host.contentStyleClass.set('custom-content-class');
    host.isOpen.set(true);
    fixture.detectChanges();

    const wrapper = document.body.querySelector('.iv-overlay-panel-wrapper.custom-panel-class');
    const content = document.body.querySelector('.iv-overlay-panel-content.custom-content-class');
    expect(wrapper).not.toBeNull();
    expect(content).not.toBeNull();
  });
});
