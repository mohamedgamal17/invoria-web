import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { IV_TABLE_COMPONENTS, type IvTableSortOrder } from '../index';

@Component({
  standalone: true,
  imports: [...IV_TABLE_COMPONENTS],
  template: `
    <iv-table [striped]="true" [hoverable]="true" [loading]="loading()">
      <iv-table-caption>Recent Orders</iv-table-caption>
      <iv-table-header>
        <iv-table-row>
          <iv-table-head [sortable]="true" [(sortDirection)]="nameSort">Customer</iv-table-head>
          <iv-table-head align="right">Total</iv-table-head>
        </iv-table-row>
      </iv-table-header>
      <iv-table-body>
        @for (row of rows(); track row.id) {
          <iv-table-row [selected]="row.id === selectedId()" [clickable]="true">
            <iv-table-cell>{{ row.customer }}</iv-table-cell>
            <iv-table-cell align="right">{{ row.total }}</iv-table-cell>
          </iv-table-row>
        }
      </iv-table-body>
      @if (rows().length === 0) {
        <iv-table-empty>No orders found</iv-table-empty>
      }
      <iv-table-footer>2 total</iv-table-footer>
    </iv-table>
  `,
})
class ComposedTableHostComponent {
  rows = signal([
    { id: 1, customer: 'Acme Corp', total: '120.00' },
    { id: 2, customer: 'Northwind', total: '340.00' },
  ]);
  selectedId = signal<number | null>(1);
  loading = signal(false);
  nameSort = signal<IvTableSortOrder | null>(null);
}

describe('IvTableComponent', () => {
  it('renders composed caption, header, rows, cells, and footer', () => {
    const fixture = TestBed.createComponent(ComposedTableHostComponent);
    fixture.detectChanges();

    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('iv-table-caption')?.textContent?.trim()).toBe('Recent Orders');
    expect(root.querySelectorAll('iv-table-body iv-table-row').length).toBe(2);
    expect(root.querySelector('iv-table-body iv-table-row')?.getAttribute('aria-selected')).toBe(
      'true',
    );
    expect(root.querySelector('iv-table-footer')?.textContent?.trim()).toBe('2 total');
  });

  it('cycles sortDirection on sortable iv-table-head click', () => {
    const fixture = TestBed.createComponent(ComposedTableHostComponent);
    fixture.detectChanges();

    const sortBtn = fixture.nativeElement.querySelector('.iv-table__sort-btn') as HTMLButtonElement;
    sortBtn.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.nameSort()).toBe('asc');

    sortBtn.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.nameSort()).toBe('desc');

    sortBtn.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.nameSort()).toBeNull();
  });

  it('renders iv-table-empty slot when empty', () => {
    const fixture = TestBed.createComponent(ComposedTableHostComponent);
    fixture.componentInstance.rows.set([]);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('iv-table-empty')?.textContent?.trim()).toBe(
      'No orders found',
    );
  });
});
