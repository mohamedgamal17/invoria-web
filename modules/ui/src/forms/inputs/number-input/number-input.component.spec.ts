import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { DollarSign, LucideAngularModule, Percent } from 'lucide-angular';
import { IV_INPUT_COMPONENTS } from '../index';
import { IvNumberInputComponent } from './index';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, IvNumberInputComponent],
  template: `<iv-number-input [formControl]="control" [clearable]="true" />`,
})
class ReactiveNumberFormHostComponent {
  control = new FormControl<number | null>(42);
}

@Component({
  standalone: true,
  imports: [LucideAngularModule, ...IV_INPUT_COMPONENTS],
  template: `
    <iv-number-input
      [value]="value()"
      [valid]="valid()"
      [loading]="loading()"
      [loadingPos]="loadingPos()"
      [clearable]="clearable()"
      [readonly]="readonly()"
      (valueChange)="value.set($event)"
    >
      <iv-input-prefix>
        <lucide-icon [img]="dollarIcon" [size]="15" />
        EGP
      </iv-input-prefix>
      <iv-input-suffix>
        .00
        <lucide-icon [img]="percentIcon" [size]="15" />
      </iv-input-suffix>
    </iv-number-input>
  `,
})
class SlottedNumberInputHostComponent {
  readonly value = signal<number | null>(99);
  readonly valid = signal<boolean | null>(null);
  readonly loading = signal(false);
  readonly loadingPos = signal<'start' | 'end'>('start');
  readonly clearable = signal(true);
  readonly readonly = signal(false);
  readonly dollarIcon = DollarSign;
  readonly percentIcon = Percent;
}

describe('IvNumberInputComponent', () => {
  let component: IvNumberInputComponent;
  let fixture: ComponentFixture<IvNumberInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        IvNumberInputComponent,
        ReactiveNumberFormHostComponent,
        SlottedNumberInputHostComponent,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(IvNumberInputComponent);
    component = fixture.componentInstance;
  });

  it('renders spinbutton with decimal inputmode', () => {
    fixture.detectChanges();

    const hostElement = fixture.nativeElement as HTMLElement;
    const input = hostElement.querySelector('input');
    expect(input?.getAttribute('role')).toBe('spinbutton');
    expect(input?.getAttribute('inputmode')).toBe('decimal');
  });

  it('switches to numeric inputmode and strips decimals in integer mode', () => {
    fixture.componentRef.setInput('mode', 'integer');
    fixture.detectChanges();

    const input = (fixture.nativeElement as HTMLElement).querySelector('input') as HTMLInputElement;
    expect(input.getAttribute('inputmode')).toBe('numeric');

    input.value = '12.34abc';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(input.value).toBe('1234');
    expect(component.value()).toBe(1234);
  });

  it('allows decimals in decimal mode and clamps min/max on blur', () => {
    fixture.componentRef.setInput('mode', 'decimal');
    fixture.componentRef.setInput('min', 5);
    fixture.componentRef.setInput('max', 100);
    fixture.detectChanges();

    const input = (fixture.nativeElement as HTMLElement).querySelector('input') as HTMLInputElement;
    input.value = '2.5';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(component.value()).toBe(2.5);

    input.dispatchEvent(new FocusEvent('blur'));
    fixture.detectChanges();
    expect(component.value()).toBe(5);
    expect(input.value).toBe('5');

    input.value = '250.75';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new FocusEvent('blur'));
    fixture.detectChanges();
    expect(component.value()).toBe(100);
    expect(input.value).toBe('100');
  });

  it('steps value on ArrowUp and ArrowDown respecting step and limits', () => {
    fixture.componentRef.setInput('value', 10);
    fixture.componentRef.setInput('step', 0.5);
    fixture.componentRef.setInput('min', 9.5);
    fixture.componentRef.setInput('max', 11);
    fixture.detectChanges();

    const input = (fixture.nativeElement as HTMLElement).querySelector('input') as HTMLInputElement;

    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp' }));
    fixture.detectChanges();
    expect(component.value()).toBe(10.5);

    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
    fixture.detectChanges();
    expect(component.value()).toBe(9.5);
  });

  it('supports validation, loading, projected prefix/suffix slots, readonly, and clearable', () => {
    const hostFixture = TestBed.createComponent(SlottedNumberInputHostComponent);
    const hostComponent = hostFixture.componentInstance;
    hostComponent.valid.set(false);
    hostFixture.detectChanges();

    const host = hostFixture.nativeElement as HTMLElement;
    const wrapper = host.querySelector('.iv-input');
    expect(wrapper?.classList.contains('iv-input--invalid')).toBe(true);
    expect(host.querySelector('.iv-input__status-icon--invalid')).not.toBeNull();
    expect(host.querySelector('iv-input-prefix.iv-input__prefix')?.textContent).toContain('EGP');
    expect(host.querySelector('iv-input-suffix.iv-input__suffix')?.textContent).toContain('.00');
    expect(host.querySelectorAll('iv-input-prefix lucide-icon, iv-input-suffix lucide-icon').length).toBe(
      2,
    );

    host.querySelector<HTMLButtonElement>('.iv-input__clear')?.click();
    hostFixture.detectChanges();
    expect(hostComponent.value()).toBeNull();
    expect(host.querySelector('.iv-input__clear')).toBeNull();

    hostComponent.valid.set(true);
    hostComponent.loading.set(true);
    hostComponent.loadingPos.set('start');
    hostComponent.readonly.set(true);
    hostFixture.detectChanges();

    expect(host.querySelector('.iv-input__status-icon--valid')).not.toBeNull();
    expect(host.querySelector('.iv-input__spinner')).not.toBeNull();
    expect(wrapper?.classList.contains('iv-input--readonly')).toBe(true);
  });

  it('renders loading spinner after prefix at start and before status icon at end', () => {
    const hostFixture = TestBed.createComponent(SlottedNumberInputHostComponent);
    const hostComponent = hostFixture.componentInstance;
    hostComponent.loading.set(true);
    hostComponent.loadingPos.set('start');
    hostFixture.detectChanges();

    const host = hostFixture.nativeElement as HTMLElement;
    const prefix = host.querySelector('.iv-input__prefix');
    const startSpinner = host.querySelector('.iv-input__spinner');
    expect(prefix).not.toBeNull();
    expect(startSpinner).not.toBeNull();
    expect(
      (prefix!.compareDocumentPosition(startSpinner!) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0,
    ).toBe(true);

    hostComponent.loadingPos.set('end');
    hostComponent.valid.set(true);
    hostFixture.detectChanges();

    const suffix = host.querySelector('.iv-input__suffix');
    const endSpinner = host.querySelector('.iv-input__spinner');
    const statusIcon = host.querySelector('.iv-input__status-icon');
    expect(suffix).not.toBeNull();
    expect(endSpinner).not.toBeNull();
    expect(statusIcon).not.toBeNull();
    expect(
      (suffix!.compareDocumentPosition(endSpinner!) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0,
    ).toBe(true);
    expect(
      (endSpinner!.compareDocumentPosition(statusIcon!) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0,
    ).toBe(true);
  });

  it('syncs with ReactiveForms ControlValueAccessor', () => {
    const hostFixture = TestBed.createComponent(ReactiveNumberFormHostComponent);
    hostFixture.detectChanges();

    const input = (hostFixture.nativeElement as HTMLElement).querySelector(
      'input',
    ) as HTMLInputElement;
    expect(input.value).toBe('42');

    input.value = '108.5';
    input.dispatchEvent(new Event('input'));
    hostFixture.detectChanges();
    expect(hostFixture.componentInstance.control.value).toBe(108.5);

    hostFixture.componentInstance.control.setValue(null);
    hostFixture.detectChanges();
    expect(input.value).toBe('');
  });
});
