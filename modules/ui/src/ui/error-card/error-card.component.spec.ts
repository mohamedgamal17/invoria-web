import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ErrorCardComponent } from './error-card.component';

describe('ErrorCardComponent', () => {
  let component: ErrorCardComponent;
  let fixture: ComponentFixture<ErrorCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErrorCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ErrorCardComponent);
    component = fixture.componentInstance;
  });

  it('renders title, message, alert icon, and retry button inside iv-card', () => {
    fixture.componentRef.setInput('title', 'Unable to load resource');
    fixture.componentRef.setInput('message', 'Server error');
    fixture.componentRef.setInput('retryLabel', 'Try again');
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('iv-card')).not.toBeNull();
    expect(element.querySelector('iv-button')).not.toBeNull();
    expect(element.querySelector('lucide-icon svg')).not.toBeNull();
    expect(element.textContent).toContain('Unable to load resource');
    expect(element.textContent).toContain('Server error');
    expect(element.textContent).toContain('Try again');
  });

  it('emits retry when iv-button is clicked', () => {
    fixture.componentRef.setInput('title', 'Error');
    fixture.componentRef.setInput('message', 'Failed');
    fixture.detectChanges();

    let retryCalled = false;
    component.retry.subscribe(() => {
      retryCalled = true;
    });

    const button = (fixture.nativeElement as HTMLElement).querySelector('button');
    button?.click();

    expect(retryCalled).toBe(true);
  });
});
