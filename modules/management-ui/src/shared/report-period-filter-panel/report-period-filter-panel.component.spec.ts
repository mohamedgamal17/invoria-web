import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReportPeriod, type ReportPeriodFilters } from '@invoria/utils';
import { ReportPeriodFilterPanelComponent } from './report-period-filter-panel.component';

describe('ReportPeriodFilterPanelComponent', () => {
  let component: ReportPeriodFilterPanelComponent;
  let fixture: ComponentFixture<ReportPeriodFilterPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportPeriodFilterPanelComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ReportPeriodFilterPanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('renders iv-table-filter, iv-label, iv-select, and clear iv-button', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('iv-table-filter')).not.toBeNull();
    expect(element.querySelector('iv-label')).not.toBeNull();
    expect(element.querySelector('iv-select')).not.toBeNull();
    expect(element.querySelector('iv-button')).not.toBeNull();
  });

  it('emits filtersChange when period changes', () => {
    const emissions: ReportPeriodFilters[] = [];
    component.filtersChange.subscribe((filters) => emissions.push(filters));

    component.onPeriodChange(ReportPeriod.Monthly);
    component.onPeriodChange(null);

    expect(emissions).toEqual([{ period: ReportPeriod.Monthly }]);
  });

  it('emits clearFilters when Clear filters button is clicked', () => {
    let cleared = false;
    component.clearFilters.subscribe(() => {
      cleared = true;
    });

    const clearButton = (fixture.nativeElement as HTMLElement).querySelector(
      'iv-button button',
    ) as HTMLButtonElement | null;
    clearButton?.click();

    expect(cleared).toBe(true);
  });
});
