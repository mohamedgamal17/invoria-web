import { describe, expect, it } from 'vitest';
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { IV_SELECT_BUTTON_COMPONENTS } from '../index';

@Component({
  standalone: true,
  imports: [...IV_SELECT_BUTTON_COMPONENTS],
  template: `
    <iv-select-button
      [(value)]="selectedValue"
      [multiple]="multiple()"
      [allowEmpty]="allowEmpty()"
      [variant]="variant()"
      [wrap]="wrap()"
      [disabled]="disabled()"
      ariaLabel="Status filter"
    >
      <iv-select-button-item [value]="null">
        <iv-select-button-label>All</iv-select-button-label>
      </iv-select-button-item>
      <iv-select-button-item value="pending">
        <iv-select-button-label>Pending</iv-select-button-label>
      </iv-select-button-item>
      <iv-select-button-item value="paid" [disabled]="paidDisabled()">
        <iv-select-button-label>Paid</iv-select-button-label>
      </iv-select-button-item>
    </iv-select-button>
  `,
})
class TestHostComponent {
  readonly selectedValue = signal<string | readonly string[] | null>(null);
  readonly multiple = signal(false);
  readonly allowEmpty = signal(true);
  readonly variant = signal<'segmented' | 'pills' | 'outline'>('segmented');
  readonly wrap = signal(true);
  readonly disabled = signal(false);
  readonly paidDisabled = signal(false);
}

@Component({
  standalone: true,
  imports: [...IV_SELECT_BUTTON_COMPONENTS, ReactiveFormsModule],
  template: `
    <iv-select-button [formControl]="control" ariaLabel="Payment type">
      <iv-select-button-item value="immediate">Immediate</iv-select-button-item>
      <iv-select-button-item value="debt">Debt</iv-select-button-item>
    </iv-select-button>
  `,
})
class ReactiveHostComponent {
  readonly control = new FormControl<string | null>('immediate');
}

describe('IvSelectButtonComponent', () => {
  it('selects an option in single mode and supports clearing when allowEmpty is true', async () => {
    await TestBed.configureTestingModule({ imports: [TestHostComponent] }).compileComponents();
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();

    const buttons = fixture.nativeElement.querySelectorAll(
      'button',
    ) as NodeListOf<HTMLButtonElement>;
    expect(buttons[0].getAttribute('aria-checked')).toBe('true');

    buttons[1].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.selectedValue()).toBe('pending');
    expect(buttons[1].getAttribute('aria-checked')).toBe('true');

    buttons[1].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.selectedValue()).toBeNull();
  });

  it('keeps active value when allowEmpty is false', async () => {
    await TestBed.configureTestingModule({ imports: [TestHostComponent] }).compileComponents();
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.componentInstance.allowEmpty.set(false);
    fixture.componentInstance.selectedValue.set('pending');
    fixture.detectChanges();

    const buttons = fixture.nativeElement.querySelectorAll(
      'button',
    ) as NodeListOf<HTMLButtonElement>;
    buttons[1].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.selectedValue()).toBe('pending');
  });

  it('toggles multiple values when multiple is true', async () => {
    await TestBed.configureTestingModule({ imports: [TestHostComponent] }).compileComponents();
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.componentInstance.multiple.set(true);
    fixture.componentInstance.selectedValue.set([]);
    fixture.detectChanges();

    const buttons = fixture.nativeElement.querySelectorAll(
      'button',
    ) as NodeListOf<HTMLButtonElement>;
    buttons[1].click();
    buttons[2].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.selectedValue()).toEqual(['pending', 'paid']);
    expect(buttons[1].getAttribute('aria-pressed')).toBe('true');

    buttons[1].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.selectedValue()).toEqual(['paid']);
  });

  it('navigates between enabled items using ArrowRight and skips disabled items', async () => {
    await TestBed.configureTestingModule({ imports: [TestHostComponent] }).compileComponents();
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.componentInstance.paidDisabled.set(true);
    fixture.detectChanges();

    const buttons = fixture.nativeElement.querySelectorAll(
      'button',
    ) as NodeListOf<HTMLButtonElement>;
    buttons[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    fixture.detectChanges();
    expect(fixture.componentInstance.selectedValue()).toBe('pending');

    buttons[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    fixture.detectChanges();
    expect(fixture.componentInstance.selectedValue()).toBeNull();
  });

  it('works with Reactive Forms ControlValueAccessor', async () => {
    await TestBed.configureTestingModule({ imports: [ReactiveHostComponent] }).compileComponents();
    const fixture = TestBed.createComponent(ReactiveHostComponent);
    fixture.detectChanges();

    const buttons = fixture.nativeElement.querySelectorAll(
      'button',
    ) as NodeListOf<HTMLButtonElement>;
    expect(buttons[0].getAttribute('aria-checked')).toBe('true');

    buttons[1].click();
    fixture.detectChanges();
    expect(fixture.componentInstance.control.value).toBe('debt');
    expect(fixture.componentInstance.control.touched).toBe(true);

    fixture.componentInstance.control.setValue('immediate');
    fixture.detectChanges();
    expect(buttons[0].getAttribute('aria-checked')).toBe('true');
  });

  it('defaults wrap to true and propagates data-iv-wrap to container and items', async () => {
    await TestBed.configureTestingModule({ imports: [TestHostComponent] }).compileComponents();
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.detectChanges();

    const hostElement = fixture.nativeElement.querySelector('iv-select-button') as HTMLElement;
    const containerElement = fixture.nativeElement.querySelector(
      '.iv-select-button',
    ) as HTMLElement;
    const itemHosts = fixture.nativeElement.querySelectorAll(
      'iv-select-button-item',
    ) as NodeListOf<HTMLElement>;

    expect(hostElement.getAttribute('data-iv-wrap')).toBe('true');
    expect(containerElement.classList.contains('iv-select-button--wrap')).toBe(true);
    itemHosts.forEach((itemHost) => {
      expect(itemHost.getAttribute('data-iv-wrap')).toBe('true');
    });
  });

  it('removes wrap class and data-iv-wrap attribute when wrap is false', async () => {
    await TestBed.configureTestingModule({ imports: [TestHostComponent] }).compileComponents();
    const fixture = TestBed.createComponent(TestHostComponent);
    fixture.componentInstance.wrap.set(false);
    fixture.detectChanges();

    const hostElement = fixture.nativeElement.querySelector('iv-select-button') as HTMLElement;
    const containerElement = fixture.nativeElement.querySelector(
      '.iv-select-button',
    ) as HTMLElement;
    const itemHosts = fixture.nativeElement.querySelectorAll(
      'iv-select-button-item',
    ) as NodeListOf<HTMLElement>;

    expect(hostElement.getAttribute('data-iv-wrap')).toBeNull();
    expect(containerElement.classList.contains('iv-select-button--wrap')).toBe(false);
    itemHosts.forEach((itemHost) => {
      expect(itemHost.getAttribute('data-iv-wrap')).toBeNull();
    });
  });
});
