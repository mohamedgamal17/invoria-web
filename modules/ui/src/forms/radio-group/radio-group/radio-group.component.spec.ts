import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import type { IvSize } from '../../../common';
import {
  IV_RADIO_GROUP_COMPONENTS,
  type IvRadioOrientation,
} from '../index';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, ...IV_RADIO_GROUP_COMPONENTS],
  template: `
    <iv-radio-group
      [(value)]="selectedMethod"
      [orientation]="orientation()"
      [size]="size()"
      [disabled]="disabled()"
      [required]="required()"
    >
      <iv-radio-group-label>Delivery Method</iv-radio-group-label>
      <iv-radio-option value="standard">
        <iv-radio-option-label>Standard</iv-radio-option-label>
        <iv-radio-option-description>3-5 business days</iv-radio-option-description>
      </iv-radio-option>
      <iv-radio-option value="express">
        <iv-radio-option-label>Express</iv-radio-option-label>
        <iv-radio-option-description>1-2 business days</iv-radio-option-description>
      </iv-radio-option>
      <iv-radio-option value="pickup" [disabled]="true">
        <iv-radio-option-label>Store Pickup</iv-radio-option-label>
      </iv-radio-option>
    </iv-radio-group>
  `,
})
class RadioGroupHostComponent {
  selectedMethod = signal<string | null>('standard');
  orientation = signal<IvRadioOrientation>('vertical');
  size = signal<IvSize>('md');
  disabled = signal(false);
  required = signal(false);
}

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, ...IV_RADIO_GROUP_COMPONENTS],
  template: `
    <iv-radio-group [formControl]="planControl" [required]="true">
      <iv-radio-option value="free">
        <iv-radio-option-label>Free</iv-radio-option-label>
      </iv-radio-option>
      <iv-radio-option value="pro">
        <iv-radio-option-label>Pro</iv-radio-option-label>
      </iv-radio-option>
    </iv-radio-group>
  `,
})
class ReactiveRadioGroupHostComponent {
  readonly planControl = new FormControl<string | null>('free');
}

describe('IvRadioGroupComponent', () => {
  let fixture: ComponentFixture<RadioGroupHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RadioGroupHostComponent, ReactiveRadioGroupHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RadioGroupHostComponent);
    fixture.detectChanges();
  });

  it('renders radiogroup role, label, orientation, and shared name across options', () => {
    const root = fixture.nativeElement as HTMLElement;
    const group = root.querySelector('[role="radiogroup"]');
    const radios = Array.from(root.querySelectorAll('input[type="radio"]')) as HTMLInputElement[];

    expect(group).not.toBeNull();
    expect(group?.classList.contains('iv-radio-group--vertical')).toBe(true);
    expect(group?.classList.contains('iv-radio-group--md')).toBe(true);
    expect(root.querySelector('.iv-radio-group__label')?.textContent).toContain('Delivery Method');
    expect(radios.length).toBe(3);
    expect(new Set(radios.map((radioInput) => radioInput.name)).size).toBe(1);
    expect(radios[0].checked).toBe(true);
    expect(radios[1].checked).toBe(false);
  });

  it('updates selected value when clicking another radio option', () => {
    const root = fixture.nativeElement as HTMLElement;
    const radios = Array.from(root.querySelectorAll('input[type="radio"]')) as HTMLInputElement[];

    radios[1].click();
    fixture.detectChanges();

    expect(fixture.componentInstance.selectedMethod()).toBe('express');
    expect(radios[0].checked).toBe(false);
    expect(radios[1].checked).toBe(true);
  });

  it('propagates orientation, size, required, and disabled to options', () => {
    fixture.componentInstance.orientation.set('horizontal');
    fixture.componentInstance.size.set('lg');
    fixture.componentInstance.required.set(true);
    fixture.componentInstance.disabled.set(true);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const group = root.querySelector('[role="radiogroup"]');
    const options = Array.from(root.querySelectorAll('.iv-radio-option'));
    const radios = Array.from(root.querySelectorAll('input[type="radio"]')) as HTMLInputElement[];

    expect(group?.classList.contains('iv-radio-group--horizontal')).toBe(true);
    expect(group?.getAttribute('aria-orientation')).toBe('horizontal');
    expect(group?.getAttribute('aria-required')).toBe('true');
    expect(group?.getAttribute('aria-disabled')).toBe('true');
    expect(options.every((option) => option.classList.contains('iv-radio-option--lg'))).toBe(true);
    expect(radios.every((radioInput) => radioInput.disabled)).toBe(true);
    expect(radios.every((radioInput) => radioInput.required)).toBe(true);
  });

  it('integrates with Reactive Forms via ControlValueAccessor', () => {
    const hostFixture = TestBed.createComponent(ReactiveRadioGroupHostComponent);
    hostFixture.detectChanges();

    const host = hostFixture.componentInstance;
    const radios = Array.from(
      (hostFixture.nativeElement as HTMLElement).querySelectorAll('input[type="radio"]'),
    ) as HTMLInputElement[];

    expect(radios[0].checked).toBe(true);

    host.planControl.setValue('pro');
    hostFixture.detectChanges();
    expect(radios[1].checked).toBe(true);

    radios[0].click();
    hostFixture.detectChanges();
    expect(host.planControl.value).toBe('free');

    host.planControl.disable();
    hostFixture.detectChanges();
    expect(radios.every((radioInput) => radioInput.disabled)).toBe(true);
  });
});
