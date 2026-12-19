import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { vi } from 'vitest';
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
  imports: [ReactiveFormsModule, IvAutocompleteComponent],
  template: `
    <iv-autocomplete
      [formControl]="control"
      [suggestions]="suggestions()"
      filterMode="local"
      optionLabel="name"
      [debounceMs]="0"
    />
  `,
})
class LocalAutocompleteHostComponent {
  control = new FormControl<CustomerOption | null>(null);
  suggestions = signal<readonly CustomerOption[]>(SAMPLE_CUSTOMERS);
}

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, IvAutocompleteComponent],
  template: `
    <iv-autocomplete
      [formControl]="control"
      [suggestions]="suggestions()"
      [multiple]="true"
      filterMode="local"
      optionLabel="name"
      optionValue="id"
      [debounceMs]="0"
    >
      <ng-template #selectedItem let-value let-item="item" let-label="label" let-remove="remove">
        <span class="custom-chip">
          {{ label }} ({{ item?.phone }})
          <button type="button" class="custom-chip-remove" (click)="remove()">x</button>
        </span>
      </ng-template>
    </iv-autocomplete>
  `,
})
class MultiCustomAutocompleteHostComponent {
  control = new FormControl<readonly string[]>([]);
  suggestions = signal<readonly CustomerOption[]>(SAMPLE_CUSTOMERS);
}

describe('IvAutocompleteComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        IvAutocompleteComponent,
        LocalAutocompleteHostComponent,
        MultiCustomAutocompleteHostComponent,
      ],
    }).compileComponents();
  });

  afterEach(() => {
    document.querySelectorAll('.iv-overlay-root').forEach((node) => node.remove());
  });

  it('does not render a dropdown toggle button', () => {
    const hostFixture = TestBed.createComponent(LocalAutocompleteHostComponent);
    hostFixture.detectChanges();

    const toggleButton = hostFixture.nativeElement.querySelector(
      'button[aria-label="Show suggestions"], button[aria-label="Close suggestions"]',
    );
    expect(toggleButton).toBeNull();
  });

  it('filters local suggestions, selects via keyboard, and renders full-width selected box', () => {
    const hostFixture = TestBed.createComponent(LocalAutocompleteHostComponent);
    hostFixture.detectChanges();

    const inputElement = hostFixture.nativeElement.querySelector('input') as HTMLInputElement;
    inputElement.value = 'nile';
    inputElement.dispatchEvent(new Event('input'));
    hostFixture.detectChanges();

    const optionRows = document.body.querySelectorAll('.iv-autocomplete-panel__option');
    expect(optionRows.length).toBe(1);
    expect(optionRows[0].textContent).toContain('Nile Traders');

    inputElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    hostFixture.detectChanges();

    expect(hostFixture.componentInstance.control.value).toEqual(SAMPLE_CUSTOMERS[1]);
    const selectedBox = hostFixture.nativeElement.querySelector(
      '.iv-autocomplete__selected-box',
    ) as HTMLElement;
    expect(selectedBox).toBeTruthy();
    expect(selectedBox.textContent).toContain('Nile Traders');
    expect(hostFixture.nativeElement.querySelector('input')).toBeNull();
  });

  it('emits debounced remote search queries and retains label with optionValue', () => {
    vi.useFakeTimers();

    const fixture: ComponentFixture<IvAutocompleteComponent<CustomerOption, string>> =
      TestBed.createComponent(IvAutocompleteComponent<CustomerOption, string>);
    const searchEvents: string[] = [];
    fixture.componentInstance.search.subscribe((event) => searchEvents.push(event.query));
    fixture.componentRef.setInput('filterMode', 'remote');
    fixture.componentRef.setInput('optionValue', 'id');
    fixture.componentRef.setInput('suggestions', SAMPLE_CUSTOMERS);
    fixture.componentRef.setInput('debounceMs', 200);
    fixture.detectChanges();

    const inputElement = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    inputElement.value = 'acme';
    inputElement.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(searchEvents).toEqual([]);
    vi.advanceTimersByTime(200);
    expect(searchEvents).toEqual(['acme']);

    const firstItem = document.body.querySelector('iv-list-item') as HTMLElement;
    firstItem.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.value()).toBe('cust-1');
    const selectedLabel = fixture.nativeElement.querySelector(
      '.iv-autocomplete__selected-label',
    ) as HTMLElement;
    expect(selectedLabel.textContent?.trim()).toBe('Acme Retail');

    fixture.destroy();
    vi.useRealTimers();
  });

  it('clears single selection box and restores input when clear button is clicked', () => {
    const hostFixture = TestBed.createComponent(LocalAutocompleteHostComponent);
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
    const fixture: ComponentFixture<IvAutocompleteComponent<CustomerOption, string>> =
      TestBed.createComponent(IvAutocompleteComponent<CustomerOption, string>);
    fixture.componentRef.setInput('multiple', true);
    fixture.componentRef.setInput('filterMode', 'local');
    fixture.componentRef.setInput('optionValue', 'id');
    fixture.componentRef.setInput('suggestions', SAMPLE_CUSTOMERS);
    fixture.detectChanges();

    const inputElement = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    inputElement.dispatchEvent(new FocusEvent('focus'));
    fixture.detectChanges();

    const listItems = document.body.querySelectorAll('iv-list-item');
    expect(listItems.length).toBe(3);

    (listItems[0] as HTMLElement).click();
    (listItems[2] as HTMLElement).click();
    fixture.detectChanges();

    expect(fixture.componentInstance.value()).toEqual(['cust-1', 'cust-3']);

    // Simulate remote suggestions changing; cached labels must still render
    fixture.componentRef.setInput('suggestions', [SAMPLE_CUSTOMERS[1]]);
    fixture.detectChanges();

    const chips = fixture.nativeElement.querySelectorAll('.iv-autocomplete__chip');
    expect(chips.length).toBe(2);
    expect(chips[0].textContent).toContain('Acme Retail');
    expect(chips[1].textContent).toContain('Cairo Mart');

    const removeBtn = chips[0].querySelector('.iv-autocomplete__chip-remove') as HTMLButtonElement;
    removeBtn.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.value()).toEqual(['cust-3']);
    fixture.destroy();
  });

  it('supports custom #selectedItem template in multiple mode with remove callback', () => {
    const hostFixture = TestBed.createComponent(MultiCustomAutocompleteHostComponent);
    hostFixture.detectChanges();

    const inputElement = hostFixture.nativeElement.querySelector('input') as HTMLInputElement;
    inputElement.dispatchEvent(new FocusEvent('focus'));
    hostFixture.detectChanges();

    const listItems = document.body.querySelectorAll('iv-list-item');
    (listItems[1] as HTMLElement).click();
    hostFixture.detectChanges();

    expect(hostFixture.componentInstance.control.value).toEqual(['cust-2']);
    const customChip = hostFixture.nativeElement.querySelector('.custom-chip') as HTMLElement;
    expect(customChip.textContent).toContain('Nile Traders (01098765432)');

    const removeBtn = customChip.querySelector('.custom-chip-remove') as HTMLButtonElement;
    removeBtn.click();
    hostFixture.detectChanges();

    expect(hostFixture.componentInstance.control.value).toEqual([]);
  });
});
