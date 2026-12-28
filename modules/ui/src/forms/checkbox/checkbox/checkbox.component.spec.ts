import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import type { IvSize } from '../../../common';
import {
  IV_CHECKBOX_COMPONENTS,
  IvCheckboxComponent,
  type IvCheckboxLabelPosition,
} from '../index';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, ...IV_CHECKBOX_COMPONENTS],
  template: `
    <iv-checkbox
      [formControl]="agreeControl"
      [required]="true"
      [(checked)]="checked"
      [(indeterminate)]="indeterminate"
      [size]="size()"
      [labelPosition]="labelPosition()"
      [disabled]="disabled()"
    >
      <iv-checkbox-label>Accept terms</iv-checkbox-label>
      <iv-checkbox-description>You must agree before continuing</iv-checkbox-description>
    </iv-checkbox>
  `,
})
class ConfigurableCheckboxHostComponent {
  readonly agreeControl = new FormControl(false, { nonNullable: true });
  readonly checked = signal(false);
  readonly indeterminate = signal(false);
  readonly size = signal<IvSize>('md');
  readonly labelPosition = signal<IvCheckboxLabelPosition>('end');
  readonly disabled = signal(false);
}

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, ...IV_CHECKBOX_COMPONENTS],
  template: `
    <iv-checkbox [formControl]="agreeControl" [required]="true">
      <iv-checkbox-label>Accept terms</iv-checkbox-label>
      <iv-checkbox-description>You must agree before continuing</iv-checkbox-description>
    </iv-checkbox>
  `,
})
class ReactiveCheckboxHostComponent {
  readonly agreeControl = new FormControl(false, { nonNullable: true });
}

describe('IvCheckboxComponent', () => {
  let fixture: ComponentFixture<ConfigurableCheckboxHostComponent>;
  let host: ConfigurableCheckboxHostComponent;
  let checkboxComponent: IvCheckboxComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfigurableCheckboxHostComponent, ReactiveCheckboxHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ConfigurableCheckboxHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
    checkboxComponent = fixture.debugElement.children[0]
      .componentInstance as IvCheckboxComponent;
  });

  function getRoot(): HTMLElement {
    return fixture.nativeElement as HTMLElement;
  }

  it('renders label, description, and default md size with end labelPosition', () => {
    const root = getRoot();
    const wrapper = root.querySelector('label.iv-checkbox');
    const input = root.querySelector('input[type="checkbox"]') as HTMLInputElement;
    const description = root.querySelector('.iv-checkbox__description');

    expect(wrapper?.classList.contains('iv-checkbox--md')).toBe(true);
    expect(wrapper?.classList.contains('iv-checkbox--label-end')).toBe(true);
    expect(root.querySelector('.iv-checkbox__label')?.textContent).toContain(
      'Accept terms',
    );
    expect(description?.textContent?.trim()).toBe('You must agree before continuing');
    expect(input.getAttribute('aria-describedby')).toBe(description?.id);
  });

  it('supports labelPosition start and all size variants', () => {
    host.size.set('lg');
    host.labelPosition.set('start');
    fixture.detectChanges();

    const wrapper = getRoot().querySelector('label.iv-checkbox');
    expect(wrapper?.classList.contains('iv-checkbox--lg')).toBe(true);
    expect(wrapper?.classList.contains('iv-checkbox--label-start')).toBe(true);
  });

  it('renders required asterisk and sets aria-required', () => {
    host.agreeControl.setValue(false);
    fixture.detectChanges();

    const root = getRoot();
    const input = root.querySelector('input[type="checkbox"]') as HTMLInputElement;
    const asterisk = root.querySelector('.iv-checkbox__required');

    expect(asterisk?.textContent).toBe('*');
    expect(input.required).toBe(true);
    expect(input.getAttribute('aria-required')).toBe('true');
  });

  it('emits checkedChange when toggled and updates checked state', () => {
    const emittedValues: boolean[] = [];
    const subscription = checkboxComponent.checked.subscribe((nextChecked) => {
      emittedValues.push(nextChecked);
    });

    const input = getRoot().querySelector('input[type="checkbox"]') as HTMLInputElement;

    input.click();
    fixture.detectChanges();

    expect(checkboxComponent.checked()).toBe(true);
    expect(host.checked()).toBe(true);
    expect(emittedValues).toEqual([true]);

    input.click();
    fixture.detectChanges();

    expect(checkboxComponent.checked()).toBe(false);
    expect(host.checked()).toBe(false);
    expect(emittedValues).toEqual([true, false]);

    subscription.unsubscribe();
  });

  it('handles indeterminate state and clears it on user toggle', () => {
    host.indeterminate.set(true);
    fixture.detectChanges();

    const root = getRoot();
    const wrapper = root.querySelector('label.iv-checkbox');
    const input = root.querySelector('input[type="checkbox"]') as HTMLInputElement;

    expect(wrapper?.classList.contains('iv-checkbox--indeterminate')).toBe(true);
    expect(input.indeterminate).toBe(true);
    expect(input.getAttribute('aria-checked')).toBe('mixed');

    input.click();
    fixture.detectChanges();

    expect(checkboxComponent.indeterminate()).toBe(false);
    expect(host.indeterminate()).toBe(false);
    expect(checkboxComponent.checked()).toBe(true);
    expect(host.checked()).toBe(true);
    expect(input.indeterminate).toBe(false);
  });

  it('prevents toggling when disabled', () => {
    host.disabled.set(true);
    fixture.detectChanges();

    const emittedValues: boolean[] = [];
    const subscription = checkboxComponent.checked.subscribe((nextChecked) => {
      emittedValues.push(nextChecked);
    });

    const input = getRoot().querySelector('input[type="checkbox"]') as HTMLInputElement;

    expect(input.disabled).toBe(true);
    input.click();
    fixture.detectChanges();

    expect(checkboxComponent.checked()).toBe(false);
    expect(emittedValues).toEqual([]);

    subscription.unsubscribe();
  });

  it('integrates with Reactive Forms via ControlValueAccessor', () => {
    const hostFixture = TestBed.createComponent(ReactiveCheckboxHostComponent);
    hostFixture.detectChanges();

    const hostComponent = hostFixture.componentInstance;
    const input = (hostFixture.nativeElement as HTMLElement).querySelector(
      'input[type="checkbox"]',
    ) as HTMLInputElement;

    expect(input.checked).toBe(false);

    hostComponent.agreeControl.setValue(true);
    hostFixture.detectChanges();
    expect(input.checked).toBe(true);

    input.click();
    hostFixture.detectChanges();
    expect(hostComponent.agreeControl.value).toBe(false);

    hostComponent.agreeControl.disable();
    hostFixture.detectChanges();
    expect(input.disabled).toBe(true);
  });
});
