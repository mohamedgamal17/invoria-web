import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Mail, Search } from 'lucide-angular';
import { IvTextInputComponent } from './index';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, IvTextInputComponent],
  template: `<iv-text-input [formControl]="control" [clearable]="true" />`,
})
class ReactiveFormHostComponent {
  control = new FormControl('initial', { nonNullable: true });
}

describe('IvTextInputComponent', () => {
  let component: IvTextInputComponent;
  let fixture: ComponentFixture<IvTextInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IvTextInputComponent, ReactiveFormHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IvTextInputComponent);
    component = fixture.componentInstance;
  });

  it('renders default text input with md size class', () => {
    fixture.detectChanges();

    const hostElement = fixture.nativeElement as HTMLElement;
    const wrapper = hostElement.querySelector('.iv-input');
    const input = hostElement.querySelector('input');

    expect(wrapper?.classList.contains('iv-input--md')).toBe(true);
    expect(input?.getAttribute('type')).toBe('text');
  });

  it('maps phone type to native tel and supports email and url types', () => {
    fixture.componentRef.setInput('type', 'phone');
    fixture.detectChanges();
    const input = (fixture.nativeElement as HTMLElement).querySelector('input');
    expect(input?.getAttribute('type')).toBe('tel');

    fixture.componentRef.setInput('type', 'email');
    fixture.detectChanges();
    expect(input?.getAttribute('type')).toBe('email');

    fixture.componentRef.setInput('type', 'url');
    fixture.detectChanges();
    expect(input?.getAttribute('type')).toBe('url');
  });

  it('applies minLength and maxLength attributes', () => {
    fixture.componentRef.setInput('minLength', 3);
    fixture.componentRef.setInput('maxLength', 20);
    fixture.detectChanges();

    const input = (fixture.nativeElement as HTMLElement).querySelector('input');
    expect(input?.getAttribute('minlength')).toBe('3');
    expect(input?.getAttribute('maxlength')).toBe('20');
    expect(input?.getAttribute('pattern')).toBeNull();
  });

  it('applies valid and invalid classes, status icons, and aria-invalid', () => {
    fixture.componentRef.setInput('valid', true);
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    const wrapper = host.querySelector('.iv-input');
    const input = host.querySelector('input');
    expect(wrapper?.classList.contains('iv-input--valid')).toBe(true);
    expect(wrapper?.classList.contains('iv-input--invalid')).toBe(false);
    expect(host.querySelector('.iv-input__status-icon--valid')).not.toBeNull();
    expect(host.querySelector('.iv-input__status-icon--invalid')).toBeNull();
    expect(input?.getAttribute('aria-invalid')).toBeNull();

    fixture.componentRef.setInput('valid', false);
    fixture.detectChanges();
    expect(wrapper?.classList.contains('iv-input--invalid')).toBe(true);
    expect(wrapper?.classList.contains('iv-input--valid')).toBe(false);
    expect(host.querySelector('.iv-input__status-icon--valid')).toBeNull();
    expect(host.querySelector('.iv-input__status-icon--invalid')).not.toBeNull();
    expect(input?.getAttribute('aria-invalid')).toBe('true');
  });

  it('renders prefix, suffix, icon at start or end, and flexible loadingPos alongside icons', () => {
    fixture.componentRef.setInput('prefix', 'https://');
    fixture.componentRef.setInput('suffix', '.com');
    fixture.componentRef.setInput('icon', Search);
    fixture.componentRef.setInput('iconPos', 'start');
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelector('.iv-input__prefix')?.textContent).toBe('https://');
    expect(host.querySelector('.iv-input__suffix')?.textContent).toBe('.com');
    expect(host.querySelectorAll('lucide-icon.iv-input__icon').length).toBe(1);

    fixture.componentRef.setInput('icon', Mail);
    fixture.componentRef.setInput('iconPos', 'end');
    fixture.componentRef.setInput('loading', true);
    fixture.componentRef.setInput('loadingPos', 'start');
    fixture.detectChanges();

    expect(host.querySelector('.iv-input__spinner')).not.toBeNull();
    expect(host.querySelector('.iv-input__icon')).not.toBeNull();
    expect(host.querySelector('input')?.getAttribute('aria-busy')).toBe('true');

    fixture.componentRef.setInput('loadingPos', 'end');
    fixture.detectChanges();
    expect(host.querySelector('.iv-input__spinner')).not.toBeNull();
    expect(host.querySelector('.iv-input__icon')).not.toBeNull();
  });

  it('renders loading spinner after icon at start and before icons at end', () => {
    const host = fixture.nativeElement as HTMLElement;

    fixture.componentRef.setInput('icon', Search);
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

    fixture.componentRef.setInput('icon', Mail);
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

  it('handles readonly and clearable states', () => {
    fixture.componentRef.setInput('value', 'hello');
    fixture.componentRef.setInput('clearable', true);
    fixture.detectChanges();

    let clearedCount = 0;
    component.cleared.subscribe(() => {
      clearedCount += 1;
    });

    const host = fixture.nativeElement as HTMLElement;
    const clearButton = host.querySelector<HTMLButtonElement>('.iv-input__clear');
    expect(clearButton).not.toBeNull();

    clearButton?.click();
    fixture.detectChanges();
    expect(component.value()).toBe('');
    expect(clearedCount).toBe(1);
    expect(host.querySelector('.iv-input__clear')).toBeNull();

    fixture.componentRef.setInput('value', 'locked');
    fixture.componentRef.setInput('readonly', true);
    fixture.detectChanges();
    expect(host.querySelector('input')?.readOnly).toBe(true);
    expect(host.querySelector('.iv-input__clear')).toBeNull();
  });

  it('syncs with ReactiveForms ControlValueAccessor', () => {
    const hostFixture = TestBed.createComponent(ReactiveFormHostComponent);
    hostFixture.detectChanges();

    const hostElement = hostFixture.nativeElement as HTMLElement;
    const input = hostElement.querySelector('input') as HTMLInputElement;
    expect(input.value).toBe('initial');

    input.value = 'updated';
    input.dispatchEvent(new Event('input'));
    hostFixture.detectChanges();
    expect(hostFixture.componentInstance.control.value).toBe('updated');

    hostFixture.componentInstance.control.disable();
    hostFixture.detectChanges();
    expect(input.disabled).toBe(true);
  });

  it('formats digits, letters, alphanumeric tokens, and escaped literals with mask', () => {
    fixture.componentRef.setInput('mask', '\\9-(999) aaa-**');
    fixture.detectChanges();

    const input = (fixture.nativeElement as HTMLElement).querySelector('input') as HTMLInputElement;
    input.value = '010abc1z';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(input.value).toBe('9-(010) abc-1z');
    expect(component.value()).toBe('9-(010) abc-1z');
  });

  it('strips invalid characters, truncates overflow, and avoids trailing-literal backspace traps', () => {
    fixture.componentRef.setInput('mask', '99/99/9999');
    fixture.detectChanges();

    const input = (fixture.nativeElement as HTMLElement).querySelector('input') as HTMLInputElement;

    input.value = '1a2b34202699';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(input.value).toBe('12/34/2026');
    expect(component.value()).toBe('12/34/2026');

    input.value = '12/';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(input.value).toBe('12');
    expect(component.value()).toBe('12');
  });

  it('emits unmasked raw value when unmask is true while displaying formatted value', () => {
    fixture.componentRef.setInput('mask', '(999) 999-9999');
    fixture.componentRef.setInput('unmask', true);
    fixture.detectChanges();

    const input = (fixture.nativeElement as HTMLElement).querySelector('input') as HTMLInputElement;
    input.value = '0101234567';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(input.value).toBe('(010) 123-4567');
    expect(component.value()).toBe('0101234567');

    component.writeValue('0129876543');
    fixture.detectChanges();
    expect(input.value).toBe('(012) 987-6543');
    expect(component.value()).toBe('0129876543');
  });

  it('clears masked value when clearable button is clicked', () => {
    fixture.componentRef.setInput('mask', '99-99');
    fixture.componentRef.setInput('clearable', true);
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    const input = host.querySelector('input') as HTMLInputElement;
    input.value = '1234';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(input.value).toBe('12-34');
    const clearButton = host.querySelector<HTMLButtonElement>('.iv-input__clear');
    expect(clearButton).not.toBeNull();

    clearButton?.click();
    fixture.detectChanges();
    expect(input.value).toBe('');
    expect(component.value()).toBe('');
  });
});
