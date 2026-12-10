import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Package } from 'lucide-angular';
import { KpiCardComponent } from './kpi-card.component';

describe('KpiCardComponent', () => {
  let fixture: ComponentFixture<KpiCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KpiCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(KpiCardComponent);
  });

  it('renders formatted numeric value, title, hint, and Lucide icon inside iv-card', () => {
    fixture.componentRef.setInput('title', 'Total Revenue');
    fixture.componentRef.setInput('value', 12500);
    fixture.componentRef.setInput('hint', 'Last 30 days');
    fixture.componentRef.setInput('icon', Package);
    fixture.componentRef.setInput('tone', 'success');
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('iv-card')).not.toBeNull();
    expect(element.textContent).toContain('Total Revenue');
    expect(element.textContent).toContain('12,500');
    expect(element.textContent).toContain('Last 30 days');
    expect(element.querySelector('lucide-icon svg')).not.toBeNull();
  });

  it('renders string values verbatim and displays skeleton blocks when loading', () => {
    fixture.componentRef.setInput('title', 'Status');
    fixture.componentRef.setInput('value', 'Optimal');
    fixture.componentRef.setInput('loading', false);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.textContent).toContain('Optimal');

    fixture.componentRef.setInput('loading', true);
    fixture.detectChanges();
    expect(element.querySelectorAll('.iv-skeleton-block').length).toBe(2);
  });
});
