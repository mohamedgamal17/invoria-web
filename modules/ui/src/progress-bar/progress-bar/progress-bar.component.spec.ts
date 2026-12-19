import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IvProgressBarComponent } from './progress-bar.component';

describe('IvProgressBarComponent', () => {
  let fixture: ComponentFixture<IvProgressBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IvProgressBarComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(IvProgressBarComponent);
  });

  it('clamps percentage and exposes ARIA progressbar attributes', () => {
    fixture.componentRef.setInput('value', 150);
    fixture.componentRef.setInput('max', 200);
    fixture.componentRef.setInput('showValue', true);
    fixture.detectChanges();

    const root = fixture.nativeElement.querySelector('.iv-progress') as HTMLElement;
    const fill = fixture.nativeElement.querySelector('.iv-progress__fill') as HTMLElement;
    const label = fixture.nativeElement.querySelector('.iv-progress__value') as HTMLElement;

    expect(root.getAttribute('role')).toBe('progressbar');
    expect(root.getAttribute('aria-valuenow')).toBe('150');
    expect(root.getAttribute('aria-valuemax')).toBe('200');
    expect(fill.style.width).toBe('75%');
    expect(label.textContent?.trim()).toBe('75%');
  });

  it('omits aria-valuenow in indeterminate mode', () => {
    fixture.componentRef.setInput('indeterminate', true);
    fixture.componentRef.setInput('tone', 'success');
    fixture.detectChanges();

    const root = fixture.nativeElement.querySelector('.iv-progress') as HTMLElement;
    expect(root.classList.contains('iv-progress--indeterminate')).toBe(true);
    expect(root.getAttribute('aria-valuenow')).toBeNull();
  });
});
