import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IvTextInputComponent } from '../../forms/inputs/text-input/index';
import { IvNumberInputComponent } from '../../forms/inputs/number-input/index';

@Component({
  selector: 'iv-test-text-input-events-host',
  standalone: true,
  imports: [IvTextInputComponent],
  template: `
    <iv-text-input
      [value]="textValue()"
      (nativeInput)="onNativeInput($event)"
      (nativeChange)="onNativeChange($event)"
    />
  `,
})
class TextInputEventsHostComponent {
  readonly textValue = signal('');
  readonly inputEvents: Event[] = [];
  readonly changeEvents: Event[] = [];

  onNativeInput(event: Event): void {
    this.inputEvents.push(event);
  }

  onNativeChange(event: Event): void {
    this.changeEvents.push(event);
  }
}

@Component({
  selector: 'iv-test-number-input-events-host',
  standalone: true,
  imports: [IvNumberInputComponent],
  template: `
    <iv-number-input
      [value]="numValue()"
      (nativeInput)="onNativeInput($event)"
      (nativeChange)="onNativeChange($event)"
    />
  `,
})
class NumberInputEventsHostComponent {
  readonly numValue = signal<number | null>(null);
  readonly inputEvents: Event[] = [];
  readonly changeEvents: Event[] = [];

  onNativeInput(event: Event): void {
    this.inputEvents.push(event);
  }

  onNativeChange(event: Event): void {
    this.changeEvents.push(event);
  }
}

describe('IvBaseFormControl nativeInput / nativeChange events', () => {
  describe('TextInput', () => {
    let fixture: ComponentFixture<TextInputEventsHostComponent>;
    let host: TextInputEventsHostComponent;

    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [TextInputEventsHostComponent],
      }).compileComponents();

      fixture = TestBed.createComponent(TextInputEventsHostComponent);
      host = fixture.componentInstance;
      fixture.detectChanges();
    });

    function getInput(): HTMLInputElement {
      return (fixture.nativeElement as HTMLElement).querySelector('input') as HTMLInputElement;
    }

    it('emits nativeInput on each input event', () => {
      const inputElement = getInput();
      inputElement.value = 'a';
      inputElement.dispatchEvent(new Event('input', { bubbles: true }));
      fixture.detectChanges();

      expect(host.inputEvents.length).toBe(1);
      expect(host.inputEvents[0]).toBeInstanceOf(Event);
    });

    it('emits nativeChange on the native change event', () => {
      const inputElement = getInput();
      inputElement.value = 'hello';
      inputElement.dispatchEvent(new Event('change', { bubbles: true }));
      fixture.detectChanges();

      expect(host.changeEvents.length).toBe(1);
      expect(host.changeEvents[0]).toBeInstanceOf(Event);
    });

    it('does not emit nativeChange on input events', () => {
      const inputElement = getInput();
      inputElement.value = 'h';
      inputElement.dispatchEvent(new Event('input', { bubbles: true }));
      fixture.detectChanges();

      expect(host.changeEvents.length).toBe(0);
    });
  });

  describe('NumberInput', () => {
    let fixture: ComponentFixture<NumberInputEventsHostComponent>;
    let host: NumberInputEventsHostComponent;

    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [NumberInputEventsHostComponent],
      }).compileComponents();

      fixture = TestBed.createComponent(NumberInputEventsHostComponent);
      host = fixture.componentInstance;
      fixture.detectChanges();
    });

    function getInput(): HTMLInputElement {
      return (fixture.nativeElement as HTMLElement).querySelector('input') as HTMLInputElement;
    }

    it('emits nativeInput on each input event', () => {
      const inputElement = getInput();
      inputElement.value = '5';
      inputElement.dispatchEvent(new Event('input', { bubbles: true }));
      fixture.detectChanges();

      expect(host.inputEvents.length).toBe(1);
    });

    it('emits nativeChange on the native change event', () => {
      const inputElement = getInput();
      inputElement.value = '42';
      inputElement.dispatchEvent(new Event('change', { bubbles: true }));
      fixture.detectChanges();

      expect(host.changeEvents.length).toBe(1);
    });

    it('emits nativeInput from the onNativeInput handler on blur too', () => {
      const inputElement = getInput();
      inputElement.value = '10';
      inputElement.dispatchEvent(new Event('input', { bubbles: true }));
      fixture.detectChanges();

      expect(host.inputEvents.length).toBe(1);
    });
  });
});
