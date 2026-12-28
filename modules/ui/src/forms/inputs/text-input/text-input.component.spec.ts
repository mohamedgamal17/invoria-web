import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { LucideAngularModule, Mail, Search } from 'lucide-angular';
import { IV_INPUT_COMPONENTS } from '../index';
import { IvTextInputComponent } from './index';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, IvTextInputComponent],
  template: `<iv-text-input [formControl]="control" [clearable]="true" />`,
})
class ReactiveFormHostComponent {
  control = new FormControl('initial', { nonNullable: true });
}

@Component({
  standalone: true,
  imports: [LucideAngularModule, ...IV_INPUT_COMPONENTS],
  template: `
    <iv-text-input
      [value]="value()"
      [valid]="valid()"
      [loading]="loading()"
      [loadingPos]="loadingPos()"
      [clearable]="clearable()"
      [readonly]="readonly()"
    >
      <iv-input-prefix>
        <lucide-icon [img]="searchIcon" [size]="15" />
        https://
      </iv-input-prefix>
      <iv-input-suffix>
        .com
        <lucide-icon [img]="mailIcon" [size]="15" />
      </iv-input-suffix>
    </iv-text-input>
  `,
})
class SlottedTextInputHostComponent {
  readonly value = signal('hello');
  readonly valid = signal<boolean | null>(null);
  readonly loading = signal(false);
  readonly loadingPos = signal<'start' | 'end'>('start');
  readonly clearable = signal(false);
  readonly readonly = signal(false);
  readonly searchIcon = Search;
  readonly mailIcon = Mail;
}

describe('IvTextInputComponent', () => {
  let component: IvTextInputComponent;
  let fixture: ComponentFixture<IvTextInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IvTextInputComponent, ReactiveFormHostComponent, SlottedTextInputHostComponent],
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

  it('renders projected prefix and suffix slots with icons and loading state', () => {
    const hostFixture = TestBed.createComponent(SlottedTextInputHostComponent);
    const hostComponent = hostFixture.componentInstance;
    hostFixture.detectChanges();

    const host = hostFixture.nativeElement as HTMLElement;
    expect(host.querySelector('iv-input-prefix.iv-input__prefix')?.textContent).toContain(
      'https://',
    );
    expect(host.querySelector('iv-input-suffix.iv-input__suffix')?.textContent).toContain('.com');
    expect(host.querySelectorAll('iv-input-prefix lucide-icon, iv-input-suffix lucide-icon').length).toBe(
      2,
    );

    hostComponent.loading.set(true);
    hostFixture.detectChanges();
    expect(host.querySelector('.iv-input__spinner')).not.toBeNull();
    expect(host.querySelector('input')?.getAttribute('aria-busy')).toBe('true');

    hostComponent.loadingPos.set('end');
    hostComponent.valid.set(true);
    hostFixture.detectChanges();
    expect(host.querySelector('.iv-input__spinner')).not.toBeNull();
    expect(host.querySelector('.iv-input__status-icon--valid')).not.toBeNull();
  });

  it('renders loading spinner after prefix at start and before status icon at end', () => {
    const hostFixture = TestBed.createComponent(SlottedTextInputHostComponent);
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
