import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListSkeletonComponent } from './list-skeleton.component';

describe('ListSkeletonComponent', () => {
  let fixture: ComponentFixture<ListSkeletonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListSkeletonComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ListSkeletonComponent);
  });

  it('renders mobile skeleton cards using iv-card and shimmer blocks', () => {
    fixture.componentRef.setInput('variant', 'mobile');
    fixture.componentRef.setInput('count', 3);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelectorAll('iv-card').length).toBe(3);
    expect(element.querySelectorAll('.iv-skeleton-block').length).toBeGreaterThan(0);
    expect(element.querySelectorAll('.iv-skeleton-circle').length).toBe(3);
  });

  it('renders table skeleton rows with multi-line cells and action placeholders', () => {
    fixture.componentRef.setInput('variant', 'table');
    fixture.componentRef.setInput('count', 2);
    fixture.componentRef.setInput('columns', [
      { width: '60%', lines: 2 },
      { width: '40%', align: 'right' },
      { width: '', actions: 2, align: 'right' },
    ]);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const rows = element.querySelectorAll('tr');
    expect(rows.length).toBe(2);
    expect(rows[0]?.querySelectorAll('td').length).toBe(3);
    expect(rows[0]?.querySelectorAll('.iv-skeleton-circle').length).toBe(2);
    expect(rows[0]?.querySelectorAll('.iv-skeleton-block').length).toBe(3);
  });
});
