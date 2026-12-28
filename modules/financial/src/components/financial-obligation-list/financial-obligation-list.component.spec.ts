import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  type FinancialObligation,
  FinancialObligationStatus,
  type PaginatorPageEvent,
} from '@invoria/utils';
import { FinancialObligationListComponent } from './financial-obligation-list.component';

const sampleObligations: FinancialObligation[] = [
  {
    id: 'pay_1234567890',
    partyId: 'sup_101',
    sourceId: 'po_501',
    party: { id: 'sup_101', name: 'Cairo Paper Mills' },
    source: { id: 'po_501', purchaseNumber: 'PO-2026-0031' },
    amount: 45000,
    outstandingAmount: 15000,
    status: FinancialObligationStatus.PartiallyPaid,
    createdAt: '2026-11-01T10:00:00Z',
    createdBy: 'system',
    lastModifiedAt: '2026-11-10T14:00:00Z',
    lastModifiedBy: 'system',
  },
];

describe('FinancialObligationListComponent', () => {
  let component: FinancialObligationListComponent;
  let fixture: ComponentFixture<FinancialObligationListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FinancialObligationListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FinancialObligationListComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('obligations', sampleObligations);
    fixture.componentRef.setInput('totalRecords', 25);
    fixture.componentRef.setInput('first', 0);
    fixture.componentRef.setInput('pageSize', 10);
    fixture.componentRef.setInput('isListLoading', false);
    fixture.componentRef.setInput('entityPlural', 'payables');
    fixture.componentRef.setInput('partyLabel', 'Supplier');
    fixture.componentRef.setInput('sourceLabel', 'Purchase Order');
    fixture.componentRef.setInput('sourceDisplayKey', 'purchaseNumber');
    fixture.detectChanges();
  });

  it('renders obligation rows, status tags, and iv-table/iv-button primitives', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Cairo Paper Mills');
    expect(element.textContent).toContain('PO-2026-0031');
    expect(element.querySelectorAll('iv-tag').length).toBeGreaterThan(0);
    expect(element.querySelector('p-table')).toBeNull();
    expect(element.querySelector('p-paginator')).toBeNull();
    expect(element.querySelector('iv-table')).not.toBeNull();
  });

  it('emits viewObligation when View Details iv-button is clicked', () => {
    const viewed: FinancialObligation[] = [];
    component.viewObligation.subscribe((obligation) => viewed.push(obligation));

    const viewButton = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('iv-button button'),
    ).find((button) => button.textContent?.includes('View Details')) as
      | HTMLButtonElement
      | undefined;

    viewButton?.click();
    expect(viewed).toEqual([sampleObligations[0]]);
  });

  it('emits pageChange when paginator emits page or page-size changes', () => {
    const pageEvents: PaginatorPageEvent[] = [];
    component.pageChange.subscribe((pageEvent) => pageEvents.push(pageEvent));

    component.onPageChange({
      first: 10,
      rows: 10,
      page: 1,
      pageCount: 3,
      totalRecords: 25,
    });
    component.onPageChange({
      first: 0,
      rows: 20,
      page: 0,
      pageCount: 2,
      totalRecords: 25,
    });

    expect(pageEvents[0]).toEqual({
      first: 10,
      rows: 10,
      page: 1,
      pageCount: 3,
      totalRecords: 25,
    });
    expect(pageEvents[1]).toEqual({
      first: 0,
      rows: 20,
      page: 0,
      pageCount: 2,
      totalRecords: 25,
    });
  });

  it('renders empty state and emits clearFilters when no obligations exist', () => {
    fixture.componentRef.setInput('obligations', []);
    fixture.componentRef.setInput('totalRecords', 0);
    fixture.detectChanges();

    let cleared = false;
    component.clearFilters.subscribe(() => {
      cleared = true;
    });

    const clearButton = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('iv-button button'),
    ).find((button) => button.textContent?.includes('Clear Filters')) as
      | HTMLButtonElement
      | undefined;
    clearButton?.click();

    expect(cleared).toBe(true);
  });

  it('renders iv-skeleton placeholders when loading', () => {
    fixture.componentRef.setInput('isListLoading', true);
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).querySelector('iv-skeleton')).not.toBeNull();
  });
});
