import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Ban, CheckCircle2, Clock, RefreshCw } from 'lucide-angular';
import { StatusStepsComponent, type StatusStep } from './status-steps.component';

describe('StatusStepsComponent', () => {
  let fixture: ComponentFixture<StatusStepsComponent>;

  const steps: StatusStep[] = [
    { label: 'Pending', icon: Clock },
    { label: 'Processing', icon: RefreshCw },
    { label: 'Completed', icon: CheckCircle2 },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatusStepsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(StatusStepsComponent);
  });

  it('renders all step labels, marks active step with aria-current, and renders caption', () => {
    fixture.componentRef.setInput('steps', steps);
    fixture.componentRef.setInput('activeIndex', 1);
    fixture.componentRef.setInput('caption', 'Currently processing');
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    const listItems = element.querySelectorAll('[role="listitem"]');
    expect(listItems.length).toBe(3);
    expect(listItems[1]?.getAttribute('aria-current')).toBe('step');
    expect(element.textContent).toContain('Pending');
    expect(element.textContent).toContain('Processing');
    expect(element.textContent).toContain('Completed');
    expect(element.textContent).toContain('Currently processing');
  });

  it('applies danger styling when active step has danger severity', () => {
    const dangerSteps: StatusStep[] = [
      { label: 'Pending', icon: Clock },
      { label: 'Cancelled', icon: Ban, severity: 'danger' },
    ];
    fixture.componentRef.setInput('steps', dangerSteps);
    fixture.componentRef.setInput('activeIndex', 1);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('.bg-danger')).not.toBeNull();
    expect(element.querySelector('.text-danger')?.textContent).toContain('Cancelled');
  });

  it('resolves legacy PrimeIcon strings with pi-spin to spinning Lucide icons without pi markup', () => {
    const legacySteps: StatusStep[] = [
      { label: 'Pending', icon: 'pi pi-clock' },
      { label: 'Allocating', icon: 'pi pi-spinner pi-spin' },
    ];
    fixture.componentRef.setInput('steps', legacySteps);
    fixture.componentRef.setInput('activeIndex', 1);
    fixture.componentRef.setInput('pulse', true);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('i.pi')).toBeNull();
    expect(element.querySelector('.animate-spin')).not.toBeNull();
    expect(element.querySelector('.animate-pulse')).not.toBeNull();
  });
});
