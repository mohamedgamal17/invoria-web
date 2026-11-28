import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { DollarSign, Hash } from 'lucide-angular';
import { IvNumberInputComponent } from './index';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, IvNumberInputComponent],
  template: `<iv-number-input [formControl]="control" [clearable]="true" />`,
})
class ReactiveNumberFormHostComponent {
  control = new FormControl<number | null>(42);
}

describe('IvNumberInputComponent', () => {
  let component: IvNumberInputComponent;
  let fixture: ComponentFixture<IvNumberInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IvNumberInputComponent, ReactiveNumberFormHostComponent],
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

  it('supports valid, loading, icon, iconPos, prefix, suffix, readonly, and clearable', () => {
    fixture.componentRef.setInput('value', 99);
    fixture.componentRef.setInput('valid', false);
    fixture.componentRef.setInput('icon', DollarSign);
    fixture.componentRef.setInput('iconPos', 'start');
    fixture.componentRef.setInput('prefix', 'EGP');
    fixture.componentRef.setInput('suffix', '.00');
    fixture.componentRef.setInput('clearable', true);
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    const wrapper = host.querySelector('.iv-input');
    expect(wrapper?.classList.contains('iv-input--invalid')).toBe(true);
    expect(host.querySelector('.iv-input__status-icon--invalid')).not.toBeNull();
    expect(host.querySelector('.iv-input__prefix')?.textContent).toBe('EGP');
    expect(host.querySelector('.iv-input__suffix')?.textContent).toBe('.00');
    expect(host.querySelectorAll('lucide-icon.iv-input__icon').length).toBe(1);

    host.querySelector<HTMLButtonElement>('.iv-input__clear')?.click();
    fixture.detectChanges();
    expect(component.value()).toBeNull();

    fixture.componentRef.setInput('valid', true);
    fixture.componentRef.setInput('icon', Hash);
    fixture.componentRef.setInput('iconPos', 'end');
    fixture.componentRef.setInput('loading', true);
    fixture.componentRef.setInput('loadingPos', 'start');
    fixture.componentRef.setInput('readonly', true);
    fixture.detectChanges();

    expect(host.querySelector('.iv-input__status-icon--valid')).not.toBeNull();
    expect(host.querySelector('.iv-input__spinner')).not.toBeNull();
    expect(host.querySelector('.iv-input__icon')).not.toBeNull();
    expect(wrapper?.classList.contains('iv-input--readonly')).toBe(true);
  });

  it('renders loading spinner after icon at start and before icons at end', () => {
    const host = fixture.nativeElement as HTMLElement;

    fixture.componentRef.setInput('icon', DollarSign);
    fixture.componentRef.setInput('iconPos', 'start');
    fixture.componentRef.setInput('loading', true);
    fixture.componentRef.setInput('loadingPos', 'start');
    fixture.detectChanges();

    const startIcon = host.querySelector('.iv-input__icon');
    const startSpinner = host.querySelector('.iv-input__spinner');
    expect(startIcon).not.toBeNull();
    expect(startSpinner).not.toBeNull();
    expect(
      (startIcon!.compareDocumentPosition(startSpinner!) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0,
    ).toBe(true);

    fixture.componentRef.setInput('icon', Hash);
    fixture.componentRef.setInput('iconPos', 'end');
    fixture.componentRef.setInput('loadingPos', 'end');
    fixture.componentRef.setInput('valid', true);
    fixture.detectChanges();

    const statusIcon = host.querySelector('.iv-input__status-icon');
    const endIcon = host.querySelector('.iv-input__icon');
    const endSpinner = host.querySelector('.iv-input__spinner');
    expect(statusIcon).not.toBeNull();
    expect(endIcon).not.toBeNull();
    expect(endSpinner).not.toBeNull();
    expect(
      (endSpinner!.compareDocumentPosition(statusIcon!) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0,
    ).toBe(true);
    expect(
      (endSpinner!.compareDocumentPosition(endIcon!) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0,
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
