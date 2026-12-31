import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { IV_TABLE_FILTER_COMPONENTS } from '../index';
import type { IvTableFilterVariant } from '../../table.types';

@Component({
  standalone: true,
  imports: [...IV_TABLE_FILTER_COMPONENTS],
  template: `
    <iv-table-filter
      [variant]="variant()"
      [activeCount]="activeCount()"
      [collapsible]="collapsible()"
      [loading]="loading()"
      [(expanded)]="expanded"
    >
      <iv-table-filter-header>Filters</iv-table-filter-header>
      <iv-table-filter-fields>
        <input type="text" placeholder="Search..." />
      </iv-table-filter-fields>
      <iv-table-filter-actions>
        <button type="button">Clear</button>
      </iv-table-filter-actions>
    </iv-table-filter>
  `,
})
class TestTableFilterHostComponent {
  variant = signal<IvTableFilterVariant>('embedded');
  activeCount = signal(0);
  collapsible = signal(false);
  loading = signal(false);
  expanded = signal(true);
}

describe('IvTableFilterComponent', () => {
  it('renders embedded variant by default with header, fields, and actions', () => {
    const fixture = TestBed.createComponent(TestTableFilterHostComponent);
    fixture.detectChanges();

    const section = fixture.nativeElement.querySelector('section') as HTMLElement;
    expect(section.classList.contains('iv-table-filter--embedded')).toBe(true);
    expect(section.querySelector('iv-table-filter-header')?.textContent?.trim()).toBe('Filters');
    expect(section.querySelector('iv-table-filter-fields input')).not.toBeNull();
    expect(section.querySelector('iv-table-filter-actions button')?.textContent?.trim()).toBe(
      'Clear',
    );
  });

  it('supports surface variant and aria-busy while loading', () => {
    const fixture = TestBed.createComponent(TestTableFilterHostComponent);
    fixture.componentInstance.variant.set('surface');
    fixture.componentInstance.loading.set(true);
    fixture.detectChanges();

    const section = fixture.nativeElement.querySelector('section') as HTMLElement;
    expect(section.classList.contains('iv-table-filter--surface')).toBe(true);
    expect(section.getAttribute('aria-busy')).toBe('true');
  });

  it('shows active filter count badge when activeCount > 0', () => {
    const fixture = TestBed.createComponent(TestTableFilterHostComponent);
    fixture.componentInstance.activeCount.set(2);
    fixture.detectChanges();

    const badge = fixture.nativeElement.querySelector('.iv-table-filter__badge') as HTMLElement;
    expect(badge).not.toBeNull();
    expect(badge.textContent?.trim()).toBe('2');
  });

  it('toggles expanded state via collapsible toggle button', () => {
    const fixture = TestBed.createComponent(TestTableFilterHostComponent);
    fixture.componentInstance.collapsible.set(true);
    fixture.detectChanges();

    const toggleButton = fixture.nativeElement.querySelector(
      '.iv-table-filter__toggle',
    ) as HTMLButtonElement;
    expect(toggleButton).not.toBeNull();
    expect(toggleButton.getAttribute('aria-expanded')).toBe('true');

    const controlsId = toggleButton.getAttribute('aria-controls');
    expect(controlsId).toBeTruthy();
    expect(fixture.nativeElement.querySelector(`#${controlsId}`)).not.toBeNull();

    toggleButton.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.expanded()).toBe(false);
    expect(toggleButton.getAttribute('aria-expanded')).toBe('false');
    expect(
      fixture.nativeElement
        .querySelector('.iv-table-filter__content')
        ?.classList.contains('iv-table-filter__content--collapsed'),
    ).toBe(true);
  });
});
