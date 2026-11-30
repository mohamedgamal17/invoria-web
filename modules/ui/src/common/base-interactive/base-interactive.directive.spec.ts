import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IvButtonComponent } from '../../button';

@Component({
  standalone: true,
  imports: [IvButtonComponent],
  template: `
    <iv-button
      text="Action"
      [disabled]="disabled()"
      (click)="onEvent('click')"
      (dblclick)="onEvent('dblclick')"
      (mouseenter)="onEvent('mouseenter')"
      (mouseleave)="onEvent('mouseleave')"
      (mousedown)="onEvent('mousedown')"
      (mouseup)="onEvent('mouseup')"
      (focus)="onEvent('focus')"
      (blur)="onEvent('blur')"
      (focusin)="onEvent('focusin')"
      (focusout)="onEvent('focusout')"
      (keydown)="onEvent('keydown')"
      (keyup)="onEvent('keyup')"
    />
  `,
})
class InteractiveEventsHostComponent {
  readonly disabled = signal(false);
  readonly events: string[] = [];

  onEvent(name: string): void {
    this.events.push(name);
  }
}

describe('IvBaseInteractiveComponent shared DOM events', () => {
  let fixture: ComponentFixture<InteractiveEventsHostComponent>;
  let host: InteractiveEventsHostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InteractiveEventsHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InteractiveEventsHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('emits mouse, focus, and keyboard events when enabled', () => {
    const button = (fixture.nativeElement as HTMLElement).querySelector(
      'button',
    ) as HTMLButtonElement;
    const hostEl = (fixture.nativeElement as HTMLElement).querySelector('iv-button') as HTMLElement;

    button.click();
    button.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
    hostEl.dispatchEvent(new MouseEvent('mouseenter'));
    hostEl.dispatchEvent(new MouseEvent('mouseleave'));
    button.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    button.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
    button.dispatchEvent(new FocusEvent('focus'));
    button.dispatchEvent(new FocusEvent('blur'));
    hostEl.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    hostEl.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
    button.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    button.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter', bubbles: true }));

    expect(host.events).toEqual([
      'click',
      'dblclick',
      'mouseenter',
      'mouseleave',
      'mousedown',
      'mouseup',
      'focus',
      'blur',
      'focusin',
      'focusout',
      'keydown',
      'keyup',
    ]);
  });

  it('suppresses action events when disabled while still allowing mouseenter/mouseleave', () => {
    host.disabled.set(true);
    fixture.detectChanges();

    const button = (fixture.nativeElement as HTMLElement).querySelector(
      'button',
    ) as HTMLButtonElement;
    const hostEl = (fixture.nativeElement as HTMLElement).querySelector('iv-button') as HTMLElement;

    button.click();
    button.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
    button.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    button.dispatchEvent(new MouseEvent('mouseup', { bubbles: true }));
    button.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    button.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter', bubbles: true }));
    hostEl.dispatchEvent(new MouseEvent('mouseenter'));
    hostEl.dispatchEvent(new MouseEvent('mouseleave'));
    hostEl.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    hostEl.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));

    expect(host.events.filter((eventName) => eventName === 'click').length).toBe(0);
    expect(host.events).toContain('mouseenter');
    expect(host.events).toContain('mouseleave');
    expect(host.events).toContain('focusin');
    expect(host.events).toContain('focusout');
  });
});
