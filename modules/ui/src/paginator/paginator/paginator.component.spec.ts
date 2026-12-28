import { Component, computed, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IvPaginatorComponent, IvPaginatorSummaryComponent } from '../index';
import type { IvPaginatorPageEvent } from '../paginator.types';

const DEFAULT_ROWS_PER_PAGE_OPTIONS = [25, 50, 100, 200] as const;

@Component({
  standalone: true,
  imports: [IvPaginatorComponent, IvPaginatorSummaryComponent],
  template: `
    <iv-paginator
      [first]="first()"
      [rows]="rows()"
      [totalRecords]="totalRecords()"
      [rowsPerPageOptions]="rowsPerPageOptions()"
      [maxVisiblePages]="maxVisiblePages()"
      [showRowsPerPage]="showRowsPerPage()"
      [showSummary]="showSummary()"
      [disabled]="disabled()"
      (pageChange)="onPageChange($event)"
    >
      <iv-paginator-summary>
        Showing {{ rangeStart() }}–{{ rangeEnd() }} of {{ totalRecords() }}
      </iv-paginator-summary>
    </iv-paginator>
  `,
})
class PaginatorHostComponent {
  readonly first = signal(0);
  readonly rows = signal(25);
  readonly totalRecords = signal(120);
  readonly rowsPerPageOptions = signal<readonly number[]>(DEFAULT_ROWS_PER_PAGE_OPTIONS);
  readonly maxVisiblePages = signal(5);
  readonly showRowsPerPage = signal(true);
  readonly showSummary = signal(true);
  readonly disabled = signal(false);
  readonly events: IvPaginatorPageEvent[] = [];

  readonly rangeStart = computed(() => {
    const total = this.totalRecords();
    if (total <= 0) {
      return 0;
    }
    return Math.min(this.first() + 1, total);
  });

  readonly rangeEnd = computed(() => {
    const total = this.totalRecords();
    return Math.min(this.first() + this.rows(), total);
  });

  onPageChange(event: IvPaginatorPageEvent): void {
    this.events.push(event);
  }
}

describe('IvPaginatorComponent', () => {
  let fixture: ComponentFixture<PaginatorHostComponent>;
  let host: PaginatorHostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaginatorHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PaginatorHostComponent);
    host = fixture.componentInstance;
  });

  afterEach(() => {
    document.body.querySelectorAll('.iv-overlay-root').forEach((node) => node.remove());
  });

  it('renders projected page range summary and visible page buttons', () => {
    host.first.set(25);
    host.rows.set(25);
    host.totalRecords.set(120);
    fixture.detectChanges();

    const summary = fixture.nativeElement.querySelector('.iv-paginator__summary') as HTMLElement;
    expect(summary.textContent?.trim()).toBe('Showing 26–50 of 120');

    const pageButtons = fixture.nativeElement.querySelectorAll(
      '.iv-paginator__pages iv-button',
    ) as NodeListOf<HTMLElement>;
    expect(pageButtons.length).toBe(9);
  });

  it('emits pageChange when navigating to next or specific page', () => {
    host.first.set(0);
    host.rows.set(25);
    host.totalRecords.set(100);
    fixture.detectChanges();

    const nextButton = fixture.nativeElement.querySelector(
      'button[aria-label="Next page"]',
    ) as HTMLButtonElement;
    nextButton.click();

    expect(host.events[0]).toEqual({
      first: 25,
      rows: 25,
      page: 1,
      pageCount: 4,
      totalRecords: 100,
    });

    const page4Button = fixture.nativeElement.querySelector(
      'button[aria-label="Page 4"]',
    ) as HTMLButtonElement;
    page4Button.click();

    expect(host.events[1]).toEqual({
      first: 75,
      rows: 25,
      page: 3,
      pageCount: 4,
      totalRecords: 100,
    });
  });

  it('resets first to 0 when rows per page changes', () => {
    host.first.set(50);
    host.rows.set(25);
    host.totalRecords.set(120);
    fixture.detectChanges();

    const trigger = fixture.nativeElement.querySelector('.iv-select') as HTMLElement;
    trigger.click();
    fixture.detectChanges();

    const options = document.body.querySelectorAll<HTMLButtonElement>(
      '.iv-select-panel button.iv-option',
    );
    options[1].click();
    fixture.detectChanges();

    expect(host.events[0]).toEqual({
      first: 0,
      rows: 50,
      page: 0,
      pageCount: 3,
      totalRecords: 120,
    });
  });

  it('renders rows-per-page dropdown with sm panel class, active selection indicator, and min-width mode', () => {
    host.first.set(0);
    host.rows.set(100);
    host.totalRecords.set(500);
    host.rowsPerPageOptions.set([25, 50, 100, 1000]);
    fixture.detectChanges();

    const trigger = fixture.nativeElement.querySelector('.iv-select') as HTMLElement;
    trigger.click();
    fixture.detectChanges();

    const panel = document.body.querySelector('.iv-overlay-panel') as HTMLElement;
    expect(panel.classList.contains('iv-select-panel--sm')).toBe(true);
    expect(panel.classList.contains('iv-paginator__rows-panel')).toBe(true);
    expect(panel.style.width).toBe('');

    const optionRows = Array.from(
      document.body.querySelectorAll<HTMLButtonElement>('.iv-select-panel button.iv-option'),
    );
    expect(optionRows.length).toBe(4);
    expect(optionRows[2].getAttribute('aria-selected')).toBe('true');
    expect(optionRows[2].classList.contains('iv-option--selected')).toBe(true);
    expect(optionRows[2].querySelector('.iv-option__check')).not.toBeNull();
  });

  it('includes custom active rows value when absent from rowsPerPageOptions', () => {
    host.first.set(0);
    host.rows.set(30);
    host.totalRecords.set(120);
    host.rowsPerPageOptions.set([25, 50, 100]);
    fixture.detectChanges();

    const triggerValue = fixture.nativeElement.querySelector(
      '.iv-select__single-value',
    ) as HTMLElement;
    expect(triggerValue.textContent?.trim()).toBe('30');
  });
});
