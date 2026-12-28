import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import type { IvSize } from '../../../common';
import { IV_RADIO_GROUP_COMPONENTS, type IvRadioLabelPosition } from '../index';

@Component({
  standalone: true,
  imports: [...IV_RADIO_GROUP_COMPONENTS],
  template: `
    <iv-radio-group>
      <iv-radio-option
        value="email"
        [size]="size()"
        [labelPosition]="labelPosition()"
        [disabled]="disabled()"
      >
        <iv-radio-option-label>Email</iv-radio-option-label>
        <iv-radio-option-description>Send updates via email</iv-radio-option-description>
      </iv-radio-option>
    </iv-radio-group>
  `,
})
class RadioOptionHostComponent {
  readonly size = signal<IvSize | null>(null);
  readonly labelPosition = signal<IvRadioLabelPosition>('end');
  readonly disabled = signal(false);
}

describe('IvRadioOptionComponent', () => {
  let fixture: ComponentFixture<RadioOptionHostComponent>;
  let host: RadioOptionHostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RadioOptionHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RadioOptionHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('renders label, description, and default md size', () => {
    const root = fixture.nativeElement as HTMLElement;
    const wrapper = root.querySelector('label.iv-radio-option');
    const description = root.querySelector('.iv-radio-option__description');

    expect(wrapper?.classList.contains('iv-radio-option--md')).toBe(true);
    expect(wrapper?.classList.contains('iv-radio-option--label-end')).toBe(true);
    expect(root.querySelector('.iv-radio-option__label')?.textContent?.trim()).toBe('Email');
    expect(description?.textContent?.trim()).toBe('Send updates via email');
  });

  it('supports labelPosition start and disabled state', () => {
    host.labelPosition.set('start');
    host.disabled.set(true);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const wrapper = root.querySelector('label.iv-radio-option');
    const input = root.querySelector('input[type="radio"]') as HTMLInputElement;

    expect(wrapper?.classList.contains('iv-radio-option--label-start')).toBe(true);
    expect(wrapper?.classList.contains('iv-radio-option--disabled')).toBe(true);
    expect(input.disabled).toBe(true);
  });
});
