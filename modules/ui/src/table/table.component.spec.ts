import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IvTableComponent } from './table.component';
import type { IvTableColumn, IvTableSortEvent } from './table.types';

interface ProductRow {
  readonly id: string;
  readonly name: string;
  readonly price: number;
}

const SAMPLE_PRODUCTS: readonly ProductRow[] = [
  { id: 'p-1', name: 'Keyboard', price: 45 },
  { id: 'p-2', name: 'Adapter', price: 15 },
  { id: 'p-3', name: 'Monitor', price: 290 },
];

const SAMPLE_COLUMNS: readonly IvTableColumn<ProductRow>[] = [
  { key: 'name', header: 'Product', sortable: true },
  { key: 'price', header: 'Price', align: 'right', sortable: true, formatter: (row) => `$${row.price}` },
];

@Component({
  standalone: true,
  imports: [IvTableComponent],
  template: `
    <iv-table [rows]="rows">
      <ng-template #header>
        <tr>
          <th>Custom Header</th>
        </tr>
      </ng-template>
      <ng-template #row let-item>
        <tr class="custom-row">
          <td>{{ item.name }}</td>
        </tr>
      </ng-template>
      <ng-template #footer>
        <tr class="custom-footer">
          <td>Total: {{ rows.length }}</td>
        </tr>
      </ng-template>
    </iv-table>
  `,
})
class CustomTemplateTableHostComponent {
  readonly rows = SAMPLE_PRODUCTS;
}

describe('IvTableComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IvTableComponent, CustomTemplateTableHostComponent],
    }).compileComponents();
  });

  afterEach(() => {
    document.querySelectorAll('.iv-overlay-root').forEach((node) => node.remove());
  });

  it('renders declarative columns, sorting, and client-side sort', () => {
    const fixture: ComponentFixture<IvTableComponent<ProductRow>> =
      TestBed.createComponent(IvTableComponent<ProductRow>);
    const sortEvents: IvTableSortEvent[] = [];
    fixture.componentInstance.sortChange.subscribe((event) => sortEvents.push(event));

    fixture.componentRef.setInput('rows', SAMPLE_PRODUCTS);
    fixture.componentRef.setInput('columns', SAMPLE_COLUMNS);
    fixture.componentRef.setInput('clientSort', true);
    fixture.detectChanges();

    const sortButtons = fixture.nativeElement.querySelectorAll(
      '.iv-table__sort-btn',
    ) as NodeListOf<HTMLButtonElement>;
    sortButtons[1].click();
    fixture.detectChanges();

    expect(sortEvents).toEqual([{ field: 'price', order: 'asc' }]);
    const firstRowCells = fixture.nativeElement.querySelectorAll('tbody tr:first-child td');
    expect(firstRowCells[0].textContent?.trim()).toBe('Adapter');
    expect(firstRowCells[1].textContent?.trim()).toBe('$15');
  });

  it('supports multiple row selection and select-all toggle', () => {
    const fixture: ComponentFixture<IvTableComponent<ProductRow>> =
      TestBed.createComponent(IvTableComponent<ProductRow>);

    fixture.componentRef.setInput('rows', SAMPLE_PRODUCTS);
    fixture.componentRef.setInput('columns', SAMPLE_COLUMNS);
    fixture.componentRef.setInput('selectionMode', 'multiple');
    fixture.detectChanges();

    const selectAllCheckbox = fixture.nativeElement.querySelector(
      'thead input[type="checkbox"]',
    ) as HTMLInputElement;
    selectAllCheckbox.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.selectedRows().length).toBe(3);

    selectAllCheckbox.click();
    fixture.detectChanges();
    expect(fixture.componentInstance.selectedRows().length).toBe(0);
  });

  it('renders loading shimmer rows and empty message states', () => {
    const fixture: ComponentFixture<IvTableComponent<ProductRow>> =
      TestBed.createComponent(IvTableComponent<ProductRow>);

    fixture.componentRef.setInput('columns', SAMPLE_COLUMNS);
    fixture.componentRef.setInput('loading', true);
    fixture.componentRef.setInput('loadingRows', 3);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('tbody tr').length).toBe(3);
    expect(fixture.nativeElement.querySelectorAll('.iv-table__shimmer').length).toBe(6);

    fixture.componentRef.setInput('loading', false);
    fixture.componentRef.setInput('rows', []);
    fixture.componentRef.setInput('emptyMessage', 'Nothing to display');
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.iv-table__empty')?.textContent?.trim()).toBe(
      'Nothing to display',
    );
  });

  it('supports custom #header, #row, and #footer templates', () => {
    const hostFixture = TestBed.createComponent(CustomTemplateTableHostComponent);
    hostFixture.detectChanges();

    expect(hostFixture.nativeElement.querySelectorAll('.custom-row').length).toBe(3);
    expect(hostFixture.nativeElement.querySelector('.custom-footer')?.textContent?.trim()).toBe(
      'Total: 3',
    );
  });
});
