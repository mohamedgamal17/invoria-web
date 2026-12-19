import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Map } from 'lucide-angular';
import { IvSelectComponent, type IvSelectOption } from '../index';

const TEST_OPTIONS: readonly IvSelectOption<string>[] = [
  { label: 'Cairo Warehouse', value: 'cairo' },
  { label: 'Alexandria Port', value: 'alex' },
  { label: 'Giza Store', value: 'giza' },
  { label: 'Disabled Hub', value: 'disabled-hub', disabled: true },
];

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, IvSelectComponent],
  template: `<iv-select [formControl]="control" [options]="options" [clearable]="true" />`,
})
class ReactiveSelectHostComponent {
  options = TEST_OPTIONS;
  control = new FormControl<string | null>('cairo');
}

@Component({
  standalone: true,
  imports: [IvSelectComponent],
  template: `
    <iv-select [options]="options()" [multiple]="true" [(value)]="selected">
      <ng-template #option let-optionItem let-isSelected="selected">
        <div class="custom-option-row" [attr.data-selected]="isSelected">
          Custom: {{ optionItem.label }}
        </div>
      </ng-template>
      <ng-template #selectedSummary let-totalCount>
        <span class="custom-summary">Total: {{ totalCount }}</span>
      </ng-template>
      <ng-template #empty>
        <span class="custom-empty">Nothing here</span>
      </ng-template>
    </iv-select>
  `,
})
class CustomTemplateSelectHostComponent {
  options = signal<readonly IvSelectOption<string>[]>(TEST_OPTIONS);
  selected: string[] = ['cairo'];
}

@Component({
  standalone: true,
  imports: [IvSelectComponent],
  template: `
    <iv-select [options]="options">
      <ng-template #dropdownIcon let-isOpen="open">
        <span class="custom-dropdown-icon" [attr.data-open]="isOpen">Map</span>
      </ng-template>
    </iv-select>
  `,
})
class CustomDropdownIconHostComponent {
  options = TEST_OPTIONS;
}

describe('IvSelectComponent', () => {
  let component: IvSelectComponent<string>;
  let fixture: ComponentFixture<IvSelectComponent<string>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        IvSelectComponent,
        ReactiveSelectHostComponent,
        CustomTemplateSelectHostComponent,
        CustomDropdownIconHostComponent,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(IvSelectComponent<string>);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('options', TEST_OPTIONS);
  });

  afterEach(() => {
    fixture.destroy();
    document.body.querySelectorAll('.iv-overlay-root').forEach((overlayEl) => overlayEl.remove());
  });

  it('renders placeholder and default md size class', () => {
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    const trigger = host.querySelector('.iv-select');
    expect(trigger?.classList.contains('iv-select--md')).toBe(true);
    expect(host.querySelector('.iv-select__placeholder')?.textContent?.trim()).toBe('Select...');
  });

  it('opens overlay on trigger click, selects an option in single mode, and closes overlay', () => {
    fixture.detectChanges();

    const trigger = (fixture.nativeElement as HTMLElement).querySelector(
      '.iv-select',
    ) as HTMLElement;
    trigger.click();
    fixture.detectChanges();

    expect(component.open()).toBe(true);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');

    const optionButtons = document.body.querySelectorAll<HTMLElement>(
      '.iv-select-panel .iv-list-item',
    );
    expect(optionButtons.length).toBe(4);

    optionButtons[1].click();
    fixture.detectChanges();

    expect(component.value()).toBe('alex');
    expect(component.open()).toBe(false);
    expect(
      (fixture.nativeElement as HTMLElement)
        .querySelector('.iv-select__single-value')
        ?.textContent?.trim(),
    ).toBe('Alexandria Port');
  });

  it('supports multiple selection with checkboxes and keeps overlay open', () => {
    fixture.componentRef.setInput('multiple', true);
    fixture.componentRef.setInput('value', ['cairo']);
    fixture.detectChanges();

    const trigger = (fixture.nativeElement as HTMLElement).querySelector(
      '.iv-select',
    ) as HTMLElement;
    trigger.click();
    fixture.detectChanges();

    const checkboxes = document.body.querySelectorAll('.iv-select__checkbox');
    expect(checkboxes.length).toBe(4);
    expect(checkboxes[0].classList.contains('iv-select__checkbox--checked')).toBe(true);
    expect(checkboxes[1].classList.contains('iv-select__checkbox--checked')).toBe(false);

    const optionButtons = document.body.querySelectorAll<HTMLElement>(
      '.iv-select-panel .iv-list-item',
    );
    optionButtons[1].click();
    fixture.detectChanges();

    expect(component.value()).toEqual(['cairo', 'alex']);
    expect(component.open()).toBe(true);
    expect((fixture.nativeElement as HTMLElement).querySelectorAll('.iv-select__chip').length).toBe(
      2,
    );

    optionButtons[0].click();
    fixture.detectChanges();
    expect(component.value()).toEqual(['alex']);
  });

  it('switches to total selected count when chips overflow horizontal space', () => {
    fixture.componentRef.setInput('multiple', true);
    fixture.componentRef.setInput('value', ['cairo', 'alex', 'giza']);
    fixture.detectChanges();

    const valuesEl = (fixture.nativeElement as HTMLElement).querySelector(
      '.iv-select__values',
    ) as HTMLElement;
    Object.defineProperty(valuesEl, 'clientWidth', { configurable: true, value: 120 });
    Object.defineProperty(valuesEl, 'scrollWidth', { configurable: true, value: 260 });

    (component as unknown as { measureOverflow: () => void }).measureOverflow();
    fixture.detectChanges();

    const summaryEl = (fixture.nativeElement as HTMLElement).querySelector('.iv-select__summary');
    expect(summaryEl?.textContent?.trim()).toBe('3 selected');
    expect((fixture.nativeElement as HTMLElement).querySelectorAll('.iv-select__chip').length).toBe(
      0,
    );
  });

  it('does not select disabled options', () => {
    fixture.detectChanges();
    component.show();
    fixture.detectChanges();

    const optionButtons = document.body.querySelectorAll<HTMLElement>(
      '.iv-select-panel .iv-list-item',
    );
    optionButtons[3].click();
    fixture.detectChanges();

    expect(component.value()).toBeNull();
    expect(component.open()).toBe(true);
  });

  it('clears value when clear button is clicked', () => {
    fixture.componentRef.setInput('clearable', true);
    fixture.componentRef.setInput('value', 'cairo');
    fixture.detectChanges();

    const clearButton = (fixture.nativeElement as HTMLElement).querySelector(
      '.iv-select__clear',
    ) as HTMLButtonElement;
    clearButton.click();
    fixture.detectChanges();

    expect(component.value()).toBeNull();
  });

  it('supports keyboard navigation with ArrowDown, Enter, and Escape', () => {
    fixture.detectChanges();

    const trigger = (fixture.nativeElement as HTMLElement).querySelector(
      '.iv-select',
    ) as HTMLElement;

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
    fixture.detectChanges();
    expect(component.open()).toBe(true);

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
    fixture.detectChanges();

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(component.value()).toBe('alex');
    expect(component.open()).toBe(false);

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
    expect(component.open()).toBe(true);

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();
    expect(component.open()).toBe(false);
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

  it('renders custom option and empty templates', () => {
    const hostFixture = TestBed.createComponent(CustomTemplateSelectHostComponent);
    hostFixture.detectChanges();

    const trigger = (hostFixture.nativeElement as HTMLElement).querySelector(
      '.iv-select',
    ) as HTMLElement;
    trigger.click();
    hostFixture.detectChanges();

    const customRows = document.body.querySelectorAll('.custom-option-row');
    expect(customRows.length).toBe(4);
    expect(customRows[0].textContent?.trim()).toBe('Custom: Cairo Warehouse');
    expect(customRows[0].getAttribute('data-selected')).toBe('true');

    hostFixture.componentInstance.options.set([]);
    hostFixture.detectChanges();
    expect(document.body.querySelector('.custom-empty')?.textContent?.trim()).toBe('Nothing here');
    hostFixture.destroy();
  });

  it('prevents opening, keyboard interaction, and chip removal while loading', () => {
    fixture.componentRef.setInput('loading', true);
    fixture.componentRef.setInput('multiple', true);
    fixture.componentRef.setInput('value', ['cairo']);
    fixture.detectChanges();

    const trigger = (fixture.nativeElement as HTMLElement).querySelector(
      '.iv-select',
    ) as HTMLElement;
    expect(trigger.classList.contains('iv-select--loading')).toBe(true);
    expect(
      (fixture.nativeElement as HTMLElement).querySelector('.iv-select__chip-remove'),
    ).toBeNull();

    trigger.click();
    fixture.detectChanges();
    expect(component.open()).toBe(false);

    component.show();
    fixture.detectChanges();
    expect(component.open()).toBe(false);

    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    trigger.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown' }));
    fixture.detectChanges();
    expect(component.open()).toBe(false);
  });

  it('renders dropdown list with default xs gap between option items', () => {
    fixture.detectChanges();

    const trigger = (fixture.nativeElement as HTMLElement).querySelector(
      '.iv-select',
    ) as HTMLElement;
    trigger.click();
    fixture.detectChanges();

    const optionList = document.body.querySelector('.iv-select-panel__list');
    expect(optionList).not.toBeNull();
    expect(optionList?.classList.contains('iv-list--gap-xs')).toBe(true);
    expect(optionList?.classList.contains('iv-list--gap-none')).toBe(false);
  });

  it('renders default rotatable chevron icon and supports custom dropdownIcon without rotation by default', () => {
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    const defaultChevron = host.querySelector('.iv-select__chevron');
    expect(defaultChevron).not.toBeNull();
    expect(defaultChevron?.classList.contains('iv-select__chevron--rotatable')).toBe(true);
    const defaultSvgHtml = defaultChevron?.innerHTML ?? '';

    fixture.componentRef.setInput('dropdownIcon', Map);
    fixture.detectChanges();

    const customChevron = host.querySelector('.iv-select__chevron');
    expect(customChevron).not.toBeNull();
    expect(customChevron?.classList.contains('iv-select__chevron--rotatable')).toBe(false);
    expect(customChevron?.innerHTML).not.toBe(defaultSvgHtml);

    fixture.componentRef.setInput('rotateDropdownIcon', true);
    fixture.detectChanges();
    expect(
      host
        .querySelector('.iv-select__chevron')
        ?.classList.contains('iv-select__chevron--rotatable'),
    ).toBe(true);

    fixture.componentRef.setInput('dropdownIcon', null);
    fixture.componentRef.setInput('rotateDropdownIcon', false);
    fixture.detectChanges();
    expect(
      host
        .querySelector('.iv-select__chevron')
        ?.classList.contains('iv-select__chevron--rotatable'),
    ).toBe(false);
  });

  it('renders projected #dropdownIcon template with open state context', () => {
    const hostFixture = TestBed.createComponent(CustomDropdownIconHostComponent);
    hostFixture.detectChanges();

    const host = hostFixture.nativeElement as HTMLElement;
    const customIcon = host.querySelector('.custom-dropdown-icon');
    expect(customIcon?.textContent?.trim()).toBe('Map');
    expect(customIcon?.getAttribute('data-open')).toBe('false');
    expect(
      host
        .querySelector('.iv-select__chevron')
        ?.classList.contains('iv-select__chevron--rotatable'),
    ).toBe(false);

    (host.querySelector('.iv-select') as HTMLElement).click();
    hostFixture.detectChanges();

    expect(host.querySelector('.custom-dropdown-icon')?.getAttribute('data-open')).toBe('true');
    hostFixture.destroy();
  });

  it('keeps active state on the selected option when highlighted on open', () => {
    fixture.componentRef.setInput('value', 'alex');
    fixture.detectChanges();

    const trigger = (fixture.nativeElement as HTMLElement).querySelector(
      '.iv-select',
    ) as HTMLElement;
    trigger.click();
    fixture.detectChanges();

    const optionWrappers = document.body.querySelectorAll('[data-iv-select-option]');
    const selectedWrapper = optionWrappers[1];
    expect(selectedWrapper.classList.contains('iv-select-panel__option--highlighted')).toBe(true);
    const activeItem = selectedWrapper.querySelector('button.iv-list-item');
    expect(activeItem?.classList.contains('iv-list-item--active')).toBe(true);
  });
});
