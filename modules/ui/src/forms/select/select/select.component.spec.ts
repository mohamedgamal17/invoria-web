import { Component, signal, viewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { IvOptionComponent } from '../../listbox';
import {
  IvSelectComponent,
  IvSelectDropdownIconComponent,
  IvSelectEmptyComponent,
  IvSelectPlaceholderComponent,
  IvSelectValueComponent,
  type IvSelectOption,
} from '../index';

const TEST_OPTIONS: readonly IvSelectOption<string>[] = [
  { label: 'Cairo Warehouse', value: 'cairo' },
  { label: 'Alexandria Port', value: 'alex' },
  { label: 'Giza Store', value: 'giza' },
  { label: 'Disabled Hub', value: 'disabled-hub', disabled: true },
];

@Component({
  standalone: true,
  imports: [
    IvSelectComponent,
    IvOptionComponent,
    IvSelectPlaceholderComponent,
    IvSelectEmptyComponent,
  ],
  template: `
    <iv-select
      #select
      [(value)]="selected"
      [multiple]="multiple()"
      [loading]="loading()"
      [clearable]="true"
    >
      <iv-select-placeholder>Select...</iv-select-placeholder>
      @for (option of options(); track option.value) {
        <iv-option [value]="option.value" [disabled]="option.disabled ?? false">
          {{ option.label }}
        </iv-option>
      }
      <iv-select-empty><span class="custom-empty">Nothing here</span></iv-select-empty>
    </iv-select>
  `,
})
class SelectHostComponent {
  readonly select = viewChild.required<IvSelectComponent<string>>('select');
  readonly options = signal<readonly IvSelectOption<string>[]>(TEST_OPTIONS);
  readonly selected = signal<string | readonly string[] | null>(null);
  readonly multiple = signal(false);
  readonly loading = signal(false);
}

@Component({
  standalone: true,
  imports: [
    ReactiveFormsModule,
    IvSelectComponent,
    IvOptionComponent,
    IvSelectPlaceholderComponent,
  ],
  template: `
    <iv-select [formControl]="control" [clearable]="true">
      <iv-select-placeholder>Select...</iv-select-placeholder>
      @for (option of options; track option.value) {
        <iv-option [value]="option.value" [disabled]="option.disabled ?? false">
          {{ option.label }}
        </iv-option>
      }
    </iv-select>
  `,
})
class ReactiveSelectHostComponent {
  options = TEST_OPTIONS;
  control = new FormControl<string | null>('cairo');
}

@Component({
  standalone: true,
  imports: [IvSelectComponent, IvOptionComponent, IvSelectValueComponent],
  template: `
    <iv-select [value]="'cairo'">
      <iv-select-value><span class="custom-value">Cairo (custom)</span></iv-select-value>
      <iv-option value="cairo">
        <span class="custom-option-row">Custom: Cairo Warehouse</span>
      </iv-option>
      <iv-option value="alex">
        <span class="custom-option-row">Custom: Alexandria Port</span>
      </iv-option>
      <iv-option value="giza">
        <span class="custom-option-row">Custom: Giza Store</span>
      </iv-option>
      <iv-option value="disabled-hub" [disabled]="true">
        <span class="custom-option-row">Custom: Disabled Hub</span>
      </iv-option>
    </iv-select>
  `,
})
class CustomOptionSelectHostComponent {}

@Component({
  standalone: true,
  imports: [IvSelectComponent, IvOptionComponent, IvSelectDropdownIconComponent],
  template: `
    <iv-select>
      <iv-select-dropdown-icon>
        <span class="custom-dropdown-icon">Map</span>
      </iv-select-dropdown-icon>
      @for (option of options; track option.value) {
        <iv-option [value]="option.value" [disabled]="option.disabled ?? false">
          {{ option.label }}
        </iv-option>
      }
    </iv-select>
  `,
})
class CustomDropdownIconSelectHostComponent {
  options = TEST_OPTIONS;
}

describe('IvSelectComponent', () => {
  let fixture: ComponentFixture<SelectHostComponent>;
  let host: SelectHostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        SelectHostComponent,
        ReactiveSelectHostComponent,
        CustomOptionSelectHostComponent,
        CustomDropdownIconSelectHostComponent,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SelectHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    fixture.destroy();
    document.body.querySelectorAll('.iv-overlay-root').forEach((overlayEl) => overlayEl.remove());
  });

  it('renders placeholder and default md size class', () => {
    const trigger = (fixture.nativeElement as HTMLElement).querySelector('.iv-select');
    expect(trigger?.classList.contains('iv-select--md')).toBe(true);
    expect(
      (fixture.nativeElement as HTMLElement).querySelector('.iv-select__placeholder')?.textContent?.trim(),
    ).toBe('Select...');
  });

  it('opens overlay on trigger click, selects an option in single mode, and closes overlay', () => {
    const trigger = (fixture.nativeElement as HTMLElement).querySelector(
      '.iv-select',
    ) as HTMLElement;
    trigger.click();
    fixture.detectChanges();

    expect(host.select().open()).toBe(true);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');

    const optionButtons = document.body.querySelectorAll<HTMLButtonElement>(
      '.iv-select-panel button.iv-option',
    );
    expect(optionButtons.length).toBe(4);

    optionButtons[1].click();
    fixture.detectChanges();

    expect(host.selected()).toBe('alex');
    expect(host.select().open()).toBe(false);
    expect(
      (fixture.nativeElement as HTMLElement)
        .querySelector('.iv-select__single-value')
        ?.textContent?.trim(),
    ).toBe('Alexandria Port');
  });

  it('supports multiple selection with checkboxes and keeps overlay open', () => {
    host.multiple.set(true);
    host.selected.set(['cairo']);
    fixture.detectChanges();

    const trigger = (fixture.nativeElement as HTMLElement).querySelector(
      '.iv-select',
    ) as HTMLElement;
    trigger.click();
    fixture.detectChanges();

    const checkboxes = document.body.querySelectorAll('.iv-option__checkbox');
    expect(checkboxes.length).toBe(4);
    expect(checkboxes[0].classList.contains('iv-option__checkbox--checked')).toBe(true);
    expect(checkboxes[1].classList.contains('iv-option__checkbox--checked')).toBe(false);

    const optionButtons = document.body.querySelectorAll<HTMLButtonElement>(
      '.iv-select-panel button.iv-option',
    );
    optionButtons[1].click();
    fixture.detectChanges();

    expect(host.selected()).toEqual(['cairo', 'alex']);
    expect(host.select().open()).toBe(true);
    expect((fixture.nativeElement as HTMLElement).querySelectorAll('.iv-select__chip').length).toBe(
      2,
    );

    optionButtons[0].click();
    fixture.detectChanges();
    expect(host.selected()).toEqual(['alex']);
  });

  it('renders a chip for every selected option in multiple mode', () => {
    host.multiple.set(true);
    host.selected.set(['cairo', 'alex', 'giza']);
    fixture.detectChanges();

    const chips = (fixture.nativeElement as HTMLElement).querySelectorAll('.iv-select__chip');
    expect(chips.length).toBe(3);
    expect(chips[0].textContent).toContain('Cairo Warehouse');
    expect(chips[1].textContent).toContain('Alexandria Port');
    expect(chips[2].textContent).toContain('Giza Store');
  });

  it('does not select disabled options', () => {
    const trigger = (fixture.nativeElement as HTMLElement).querySelector(
      '.iv-select',
    ) as HTMLElement;
    trigger.click();
    fixture.detectChanges();

    const optionButtons = document.body.querySelectorAll<HTMLButtonElement>(
      '.iv-select-panel button.iv-option',
    );
    optionButtons[3].click();
    fixture.detectChanges();

    expect(host.selected()).toBeNull();
    expect(host.select().open()).toBe(true);
  });

  it('clears value when clear button is clicked', () => {
    host.selected.set('cairo');
    fixture.detectChanges();

    const clearButton = (fixture.nativeElement as HTMLElement).querySelector(
      '.iv-select__clear',
    ) as HTMLButtonElement;
    clearButton.click();
    fixture.detectChanges();

    expect(host.selected()).toBeNull();
  });

  it('supports keyboard navigation with ArrowDown, Enter, and Escape', () => {
    const trigger = (fixture.nativeElement as HTMLElement).querySelector(
      '.iv-select',
    ) as HTMLElement;

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
    fixture.detectChanges();
    expect(host.select().open()).toBe(true);

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
    fixture.detectChanges();

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(host.selected()).toBe('alex');
    expect(host.select().open()).toBe(false);

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(host.select().open()).toBe(true);

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(host.select().open()).toBe(false);
  });

  it('integrates with Angular Reactive Forms ControlValueAccessor', () => {
    const hostFixture = TestBed.createComponent(ReactiveSelectHostComponent);
    hostFixture.detectChanges();

    const hostComponent = hostFixture.componentInstance;
    expect(
      (hostFixture.nativeElement as HTMLElement)
        .querySelector('.iv-select__single-value')
        ?.textContent?.trim(),
    ).toBe('Cairo Warehouse');

    hostComponent.control.setValue('giza');
    hostFixture.detectChanges();
    expect(
      (hostFixture.nativeElement as HTMLElement)
        .querySelector('.iv-select__single-value')
        ?.textContent?.trim(),
    ).toBe('Giza Store');

    hostComponent.control.disable();
    hostFixture.detectChanges();
    const trigger = (hostFixture.nativeElement as HTMLElement).querySelector('.iv-select');
    expect(trigger?.classList.contains('iv-select--disabled')).toBe(true);
    hostFixture.destroy();
  });

  it('renders projected custom option and custom value slots', () => {
    const hostFixture = TestBed.createComponent(CustomOptionSelectHostComponent);
    hostFixture.detectChanges();

    expect(
      (hostFixture.nativeElement as HTMLElement)
        .querySelector('.custom-value')
        ?.textContent?.trim(),
    ).toBe('Cairo (custom)');

    const trigger = (hostFixture.nativeElement as HTMLElement).querySelector(
      '.iv-select',
    ) as HTMLElement;
    trigger.click();
    hostFixture.detectChanges();

    const customRows = document.body.querySelectorAll<HTMLElement>('.custom-option-row');
    expect(customRows.length).toBe(4);
    expect(customRows[0].textContent?.trim()).toBe('Custom: Cairo Warehouse');
    expect(customRows[0].closest('button')?.getAttribute('aria-selected')).toBe('true');
    hostFixture.destroy();
  });

  it('renders projected empty state when no options are available', () => {
    host.options.set([]);
    fixture.detectChanges();

    const trigger = (fixture.nativeElement as HTMLElement).querySelector(
      '.iv-select',
    ) as HTMLElement;
    trigger.click();
    fixture.detectChanges();

    expect(document.body.querySelector('.custom-empty')?.textContent?.trim()).toBe('Nothing here');
  });

  it('renders loading state and hides chip removal controls while loading', () => {
    host.loading.set(true);
    host.multiple.set(true);
    host.selected.set(['cairo']);
    fixture.detectChanges();

    const trigger = (fixture.nativeElement as HTMLElement).querySelector(
      '.iv-select',
    ) as HTMLElement;
    expect(trigger.classList.contains('iv-select--loading')).toBe(true);
    expect(
      (fixture.nativeElement as HTMLElement).querySelector('.iv-select__chip-remove'),
    ).toBeNull();
  });

  it('renders dropdown panel list with projected option items', () => {
    const trigger = (fixture.nativeElement as HTMLElement).querySelector(
      '.iv-select',
    ) as HTMLElement;
    trigger.click();
    fixture.detectChanges();

    const optionList = document.body.querySelector('.iv-select-panel__list');
    expect(optionList).not.toBeNull();
    expect(optionList?.querySelectorAll('button.iv-option').length).toBe(4);
  });

  it('renders default rotatable chevron icon', () => {
    const host = fixture.nativeElement as HTMLElement;
    const defaultChevron = host.querySelector('.iv-select__chevron');
    expect(defaultChevron).not.toBeNull();
    expect(defaultChevron?.classList.contains('iv-select__chevron--rotatable')).toBe(true);
  });

  it('renders projected custom dropdown icon without rotatable class', () => {
    const hostFixture = TestBed.createComponent(CustomDropdownIconSelectHostComponent);
    hostFixture.detectChanges();

    const host = hostFixture.nativeElement as HTMLElement;
    const customIcon = host.querySelector('.custom-dropdown-icon');
    expect(customIcon?.textContent?.trim()).toBe('Map');
    expect(
      host
        .querySelector('.iv-select__chevron')
        ?.classList.contains('iv-select__chevron--rotatable'),
    ).toBe(false);

    (host.querySelector('.iv-select') as HTMLElement).click();
    hostFixture.detectChanges();
    expect(host.querySelector('.custom-dropdown-icon')?.textContent?.trim()).toBe('Map');
    hostFixture.destroy();
  });

  it('marks the selected option with selected state when opened', () => {
    host.selected.set('alex');
    fixture.detectChanges();

    const trigger = (fixture.nativeElement as HTMLElement).querySelector(
      '.iv-select',
    ) as HTMLElement;
    trigger.click();
    fixture.detectChanges();

    const optionButtons = document.body.querySelectorAll<HTMLButtonElement>(
      '.iv-select-panel button.iv-option',
    );
    expect(optionButtons[1].classList.contains('iv-option--selected')).toBe(true);
    expect(optionButtons[1].getAttribute('aria-selected')).toBe('true');
  });
});
