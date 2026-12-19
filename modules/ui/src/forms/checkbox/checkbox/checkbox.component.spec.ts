import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { IvCheckboxComponent } from '../index';

@Component({
  standalone: true,
  imports: [IvCheckboxComponent, ReactiveFormsModule],
  template: `
    <iv-checkbox
      [formControl]="agreeControl"
      label="Accept terms"
      description="You must agree before continuing"
      [required]="true"
    />
  `,
})
class ReactiveCheckboxHostComponent {
  readonly agreeControl = new FormControl(false, { nonNullable: true });
}

describe('IvCheckboxComponent', () => {
  let fixture: ComponentFixture<IvCheckboxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IvCheckboxComponent, ReactiveCheckboxHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IvCheckboxComponent);
  });

  it('renders label, description, and default md size with end labelPosition', () => {
    fixture.componentRef.setInput('label', 'Subscribe to updates');
    fixture.componentRef.setInput('description', 'Receive weekly release notes');
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const wrapper = root.querySelector('label.iv-checkbox');
    const input = root.querySelector('input[type="checkbox"]') as HTMLInputElement;
    const description = root.querySelector('.iv-checkbox__description');

    expect(wrapper?.classList.contains('iv-checkbox--md')).toBe(true);
    expect(wrapper?.classList.contains('iv-checkbox--label-end')).toBe(true);
    expect(root.querySelector('.iv-checkbox__label')?.textContent).toContain(
      'Subscribe to updates',
    );
    expect(description?.textContent?.trim()).toBe('Receive weekly release notes');
    expect(input.getAttribute('aria-describedby')).toBe(description?.id);
  });

  it('supports labelPosition start and all size variants', () => {
    fixture.componentRef.setInput('label', 'Compact option');
    fixture.componentRef.setInput('size', 'lg');
    fixture.componentRef.setInput('labelPosition', 'start');
    fixture.detectChanges();

    const wrapper = (fixture.nativeElement as HTMLElement).querySelector('label.iv-checkbox');
    expect(wrapper?.classList.contains('iv-checkbox--lg')).toBe(true);
    expect(wrapper?.classList.contains('iv-checkbox--label-start')).toBe(true);
  });

  it('renders required asterisk and sets aria-required', () => {
    fixture.componentRef.setInput('label', 'Required field');
    fixture.componentRef.setInput('required', true);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const input = root.querySelector('input[type="checkbox"]') as HTMLInputElement;
    const asterisk = root.querySelector('.iv-checkbox__required');

    expect(asterisk?.textContent).toBe('*');
    expect(input.required).toBe(true);
    expect(input.getAttribute('aria-required')).toBe('true');
  });

  it('emits checkedChange when toggled and updates checked state', () => {
    fixture.componentRef.setInput('label', 'Enable notifications');
    fixture.detectChanges();

    const emittedValues: boolean[] = [];
    const subscription = fixture.componentInstance.checked.subscribe((nextChecked) => {
      emittedValues.push(nextChecked);
    });

    const input = (fixture.nativeElement as HTMLElement).querySelector(
      'input[type="checkbox"]',
    ) as HTMLInputElement;

    input.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.checked()).toBe(true);
    expect(emittedValues).toEqual([true]);

    input.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.checked()).toBe(false);
    expect(emittedValues).toEqual([true, false]);

    subscription.unsubscribe();
  });

  it('handles indeterminate state and clears it on user toggle', () => {
    fixture.componentRef.setInput('label', 'Select all');
    fixture.componentRef.setInput('indeterminate', true);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const wrapper = root.querySelector('label.iv-checkbox');
    const input = root.querySelector('input[type="checkbox"]') as HTMLInputElement;

    expect(wrapper?.classList.contains('iv-checkbox--indeterminate')).toBe(true);
    expect(input.indeterminate).toBe(true);
    expect(input.getAttribute('aria-checked')).toBe('mixed');

    input.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.indeterminate()).toBe(false);
    expect(fixture.componentInstance.checked()).toBe(true);
    expect(input.indeterminate).toBe(false);
  });

  it('prevents toggling when disabled', () => {
    fixture.componentRef.setInput('label', 'Disabled checkbox');
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();

    const emittedValues: boolean[] = [];
    const subscription = fixture.componentInstance.checked.subscribe((nextChecked) => {
      emittedValues.push(nextChecked);
    });

    const input = (fixture.nativeElement as HTMLElement).querySelector(
      'input[type="checkbox"]',
    ) as HTMLInputElement;

    expect(input.disabled).toBe(true);
    input.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.checked()).toBe(false);
    expect(emittedValues).toEqual([]);

    subscription.unsubscribe();
  });

  it('integrates with Reactive Forms via ControlValueAccessor', () => {
    const hostFixture = TestBed.createComponent(ReactiveCheckboxHostComponent);
    hostFixture.detectChanges();

    const host = hostFixture.componentInstance;
    const input = (hostFixture.nativeElement as HTMLElement).querySelector(
      'input[type="checkbox"]',
    ) as HTMLInputElement;

    expect(input.checked).toBe(false);

    host.agreeControl.setValue(true);
    hostFixture.detectChanges();
    expect(input.checked).toBe(true);

    input.click();
    hostFixture.detectChanges();
    expect(host.agreeControl.value).toBe(false);

    host.agreeControl.disable();
    hostFixture.detectChanges();
    expect(input.disabled).toBe(true);
  });
});
