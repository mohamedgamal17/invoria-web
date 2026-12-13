import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IvRadioOptionComponent } from './radio-option.component';

describe('IvRadioOptionComponent', () => {
  let fixture: ComponentFixture<IvRadioOptionComponent<string>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IvRadioOptionComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IvRadioOptionComponent<string>);
  });

  it('renders label, description, and default md size', () => {
    fixture.componentRef.setInput('value', 'email');
    fixture.componentRef.setInput('label', 'Email');
    fixture.componentRef.setInput('description', 'Send updates via email');
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const wrapper = root.querySelector('label.iv-radio-option');
    const description = root.querySelector('.iv-radio-option__description');

    expect(wrapper?.classList.contains('iv-radio-option--md')).toBe(true);
    expect(wrapper?.classList.contains('iv-radio-option--label-end')).toBe(true);
    expect(root.querySelector('.iv-radio-option__label')?.textContent?.trim()).toBe('Email');
    expect(description?.textContent?.trim()).toBe('Send updates via email');
  });

  it('supports labelPosition start and disabled state', () => {
    fixture.componentRef.setInput('value', 'sms');
    fixture.componentRef.setInput('label', 'SMS');
    fixture.componentRef.setInput('labelPosition', 'start');
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    const wrapper = root.querySelector('label.iv-radio-option');
    const input = root.querySelector('input[type="radio"]') as HTMLInputElement;

    expect(wrapper?.classList.contains('iv-radio-option--label-start')).toBe(true);
    expect(wrapper?.classList.contains('iv-radio-option--disabled')).toBe(true);
    expect(input.disabled).toBe(true);
  });
});
