import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { vi } from 'vitest';
import { IvOptionComponent } from '../../listbox';
import { IvAutocompleteSelectedComponent } from '../autocomplete-selected';
import type { IvAutocompleteSearchEvent } from '../autocomplete.types';
import { IvAutocompleteComponent } from './autocomplete.component';

interface CustomerOption {
  readonly id: string;
  readonly name: string;
  readonly phone: string;
}

const SAMPLE_CUSTOMERS: readonly CustomerOption[] = [
  { id: 'cust-1', name: 'Acme Retail', phone: '01012345678' },
  { id: 'cust-2', name: 'Nile Traders', phone: '01098765432' },
  { id: 'cust-3', name: 'Cairo Mart', phone: '01155554444' },
];

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, IvAutocompleteComponent, IvOptionComponent],
  template: `
    <iv-autocomplete [formControl]="control" [debounceMs]="0">
      @for (customer of customers; track customer.id) {
        <iv-option [value]="customer">{{ customer.name }}</iv-option>
      }
    </iv-autocomplete>
  `,
})
class SingleAutocompleteHostComponent {
  readonly control = new FormControl<CustomerOption | null>(null);
  readonly customers = SAMPLE_CUSTOMERS;
}

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, IvAutocompleteComponent, IvOptionComponent],
  template: `
    <iv-autocomplete [formControl]="control" [debounceMs]="200" (search)="onSearch($event)">
      @for (customer of customers; track customer.id) {
        <iv-option [value]="customer.id">{{ customer.name }}</iv-option>
      }
    </iv-autocomplete>
  `,
})
class RemoteAutocompleteHostComponent {
  readonly control = new FormControl<string | null>(null);
  readonly customers = SAMPLE_CUSTOMERS;
  readonly searchQueries: string[] = [];

  onSearch(searchEvent: IvAutocompleteSearchEvent): void {
    this.searchQueries.push(searchEvent.query);
  }
}

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, IvAutocompleteComponent, IvOptionComponent],
  template: `
    <iv-autocomplete [formControl]="control" [multiple]="true" [debounceMs]="0">
      @for (customer of customers; track customer.id) {
        <iv-option [value]="customer.id">{{ customer.name }}</iv-option>
      }
    </iv-autocomplete>
  `,
})
class MultipleAutocompleteHostComponent {
  readonly control = new FormControl<readonly string[]>([], { nonNullable: true });
  readonly customers = SAMPLE_CUSTOMERS;
}

@Component({
  standalone: true,
  imports: [
    ReactiveFormsModule,
    IvAutocompleteComponent,
    IvAutocompleteSelectedComponent,
    IvOptionComponent,
  ],
  template: `
    <iv-autocomplete [formControl]="control">
      <iv-autocomplete-selected>
        <span class="custom-selected">
          {{ control.value?.name }} ({{ control.value?.phone }})
        </span>
      </iv-autocomplete-selected>
      @for (customer of customers; track customer.id) {
        <iv-option [value]="customer">{{ customer.name }}</iv-option>
      }
    </iv-autocomplete>
  `,
})
class CustomSelectedAutocompleteHostComponent {
  readonly control = new FormControl<CustomerOption | null>(SAMPLE_CUSTOMERS[0]);
  readonly customers = SAMPLE_CUSTOMERS;
}

describe('IvAutocompleteComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        SingleAutocompleteHostComponent,
        RemoteAutocompleteHostComponent,
        MultipleAutocompleteHostComponent,
        CustomSelectedAutocompleteHostComponent,
      ],
    }).compileComponents();
  });

  afterEach(() => {
    document.querySelectorAll('.iv-overlay-root').forEach((node) => node.remove());
    vi.useRealTimers();
  });

  it('does not render a dropdown toggle button', () => {
    const hostFixture = TestBed.createComponent(SingleAutocompleteHostComponent);
    hostFixture.detectChanges();

    const toggleButton = hostFixture.nativeElement.querySelector(
      'button[aria-label="Show suggestions"], button[aria-label="Close suggestions"]',
    );
    expect(toggleButton).toBeNull();
  });

  it('emits debounced search queries and selects a projected option with its label', () => {
    vi.useFakeTimers();

    const hostFixture = TestBed.createComponent(RemoteAutocompleteHostComponent);
    hostFixture.detectChanges();
    const host = hostFixture.componentInstance;

    const inputElement = hostFixture.nativeElement.querySelector('input') as HTMLInputElement;
    inputElement.value = 'acme';
    inputElement.dispatchEvent(new Event('input'));
    hostFixture.detectChanges();

    expect(host.searchQueries).toEqual([]);
    vi.advanceTimersByTime(200);
    expect(host.searchQueries).toEqual(['acme']);

    const firstOption = document.body.querySelector('button.iv-option') as HTMLButtonElement;
    firstOption.click();
    hostFixture.detectChanges();

    expect(host.control.value).toBe('cust-1');
    const selectedLabel = hostFixture.nativeElement.querySelector(
      '.iv-autocomplete__selected-label',
    ) as HTMLElement;
    expect(selectedLabel.textContent?.trim()).toBe('Acme Retail');
  });

  it('clears single selection box and restores input when clear button is clicked', () => {
    const hostFixture = TestBed.createComponent(SingleAutocompleteHostComponent);
    hostFixture.componentInstance.control.setValue(SAMPLE_CUSTOMERS[0]);
    hostFixture.detectChanges();

    const clearButton = hostFixture.nativeElement.querySelector(
      'button[aria-label="Clear selection"]',
    ) as HTMLButtonElement;
    expect(clearButton).toBeTruthy();
    clearButton.click();
    hostFixture.detectChanges();

    expect(hostFixture.componentInstance.control.value).toBeNull();
    expect(hostFixture.nativeElement.querySelector('input')).toBeTruthy();
  });

  it('supports multiple selection with default chips and keeps input active', () => {
    const hostFixture = TestBed.createComponent(MultipleAutocompleteHostComponent);
    hostFixture.detectChanges();
    const host = hostFixture.componentInstance;

    const inputElement = hostFixture.nativeElement.querySelector('input') as HTMLInputElement;
    inputElement.dispatchEvent(new FocusEvent('focus'));
    hostFixture.detectChanges();

    const optionButtons = document.body.querySelectorAll<HTMLButtonElement>('button.iv-option');
    expect(optionButtons.length).toBe(3);

    optionButtons[0].click();
    optionButtons[2].click();
    hostFixture.detectChanges();

    expect(host.control.value).toEqual(['cust-1', 'cust-3']);
    expect(hostFixture.nativeElement.querySelector('input')).toBeTruthy();

    const chips = hostFixture.nativeElement.querySelectorAll('.iv-autocomplete__chip');
    expect(chips.length).toBe(2);
    expect(chips[0].textContent).toContain('Acme Retail');
    expect(chips[1].textContent).toContain('Cairo Mart');

    const removeBtn = chips[0].querySelector('.iv-autocomplete__chip-remove') as HTMLButtonElement;
    removeBtn.click();
    hostFixture.detectChanges();

    expect(host.control.value).toEqual(['cust-3']);
  });

  it('renders projected iv-autocomplete-selected content for a single selected value', () => {
    const hostFixture = TestBed.createComponent(CustomSelectedAutocompleteHostComponent);
    hostFixture.detectChanges();

    const customSelected = hostFixture.nativeElement.querySelector(
      '.custom-selected',
    ) as HTMLElement;
    expect(customSelected.textContent).toContain('Acme Retail (01012345678)');
    expect(hostFixture.nativeElement.querySelector('.iv-autocomplete__selected-label')).toBeNull();
  });
});
