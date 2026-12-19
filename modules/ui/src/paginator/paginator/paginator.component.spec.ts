import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IvPaginatorComponent } from './paginator.component';
import type { IvPaginatorPageEvent } from '../paginator.types';

describe('IvPaginatorComponent', () => {
  let fixture: ComponentFixture<IvPaginatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IvPaginatorComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IvPaginatorComponent);
  });

  afterEach(() => {
    document.querySelectorAll('.iv-overlay-root').forEach((node) => node.remove());
  });

  it('renders page range summary and visible page buttons', () => {
    fixture.componentRef.setInput('first', 25);
    fixture.componentRef.setInput('rows', 25);
    fixture.componentRef.setInput('totalRecords', 120);
    fixture.detectChanges();

    const summary = fixture.nativeElement.querySelector('.iv-paginator__summary') as HTMLElement;
    expect(summary.textContent?.trim()).toBe('Showing 26–50 of 120');

    const pageButtons = fixture.nativeElement.querySelectorAll(
      '.iv-paginator__pages iv-button',
    ) as NodeListOf<HTMLElement>;
    expect(pageButtons.length).toBe(9);
  });

  it('emits pageChange when navigating to next or specific page', () => {
    const events: IvPaginatorPageEvent[] = [];
    fixture.componentInstance.pageChange.subscribe((event) => events.push(event));

    fixture.componentRef.setInput('first', 0);
    fixture.componentRef.setInput('rows', 25);
    fixture.componentRef.setInput('totalRecords', 100);
    fixture.detectChanges();

    const nextButton = fixture.nativeElement.querySelector(
      'button[aria-label="Next page"]',
    ) as HTMLButtonElement;
    nextButton.click();

    expect(events[0]).toEqual({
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

    expect(events[1]).toEqual({
      first: 75,
      rows: 25,
      page: 3,
      pageCount: 4,
      totalRecords: 100,
    });
  });

  it('resets first to 0 when rows per page changes', () => {
    const events: IvPaginatorPageEvent[] = [];
    fixture.componentInstance.pageChange.subscribe((event) => events.push(event));

    fixture.componentRef.setInput('first', 50);
    fixture.componentRef.setInput('rows', 25);
    fixture.componentRef.setInput('totalRecords', 120);
    fixture.detectChanges();

    const trigger = fixture.nativeElement.querySelector('.iv-select') as HTMLElement;
    trigger.click();
    fixture.detectChanges();

    const options = document.body.querySelectorAll('iv-list-item');
    (options[1] as HTMLElement).click();
    fixture.detectChanges();

    expect(events[0]).toEqual({
      first: 0,
      rows: 50,
      page: 0,
      pageCount: 3,
      totalRecords: 120,
    });
  });

  it('renders rows-per-page dropdown with sm panel class, active selection indicator, and min-width mode', () => {
    fixture.componentRef.setInput('first', 0);
    fixture.componentRef.setInput('rows', 100);
    fixture.componentRef.setInput('totalRecords', 500);
    fixture.componentRef.setInput('rowsPerPageOptions', [25, 50, 100, 1000]);
    fixture.detectChanges();

    const trigger = fixture.nativeElement.querySelector('.iv-select') as HTMLElement;
    trigger.click();
    fixture.detectChanges();

    const panel = document.body.querySelector('.iv-overlay-panel') as HTMLElement;
    expect(panel.classList.contains('iv-select-panel--sm')).toBe(true);
    expect(panel.classList.contains('iv-paginator__rows-panel')).toBe(true);
    expect(panel.style.width).toBe('');

    const optionRows = Array.from(
      document.body.querySelectorAll<HTMLElement>('[data-iv-select-option]'),
    );
    expect(optionRows.length).toBe(4);
    expect(optionRows[2].getAttribute('aria-selected')).toBe('true');
    expect(optionRows[2].classList.contains('iv-select-panel__option--selected')).toBe(true);
    expect(optionRows[2].querySelector('.iv-list-item--active')).not.toBeNull();
    expect(optionRows[2].querySelector('.iv-select-panel__item-check')).not.toBeNull();
  });

  it('includes custom active rows value when absent from rowsPerPageOptions', () => {
    fixture.componentRef.setInput('first', 0);
    fixture.componentRef.setInput('rows', 30);
    fixture.componentRef.setInput('totalRecords', 120);
    fixture.componentRef.setInput('rowsPerPageOptions', [25, 50, 100]);
    fixture.detectChanges();

    const triggerValue = fixture.nativeElement.querySelector(
      '.iv-select__single-value',
    ) as HTMLElement;
    expect(triggerValue.textContent?.trim()).toBe('30');
  });
});
