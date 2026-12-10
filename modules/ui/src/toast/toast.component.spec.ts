import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { IvToastComponent } from './toast.component';
import { IvToastService } from './toast.service';

describe('IvToastComponent & IvToastService', () => {
  let fixture: ComponentFixture<IvToastComponent>;
  let toastService: IvToastService;

  beforeEach(async () => {
    vi.useFakeTimers();
    await TestBed.configureTestingModule({
      imports: [IvToastComponent],
    }).compileComponents();

    toastService = TestBed.inject(IvToastService);
    toastService.clear();
    fixture = TestBed.createComponent(IvToastComponent);
    fixture.detectChanges();
  });

  afterEach(() => {
    toastService.clear();
    vi.useRealTimers();
  });

  it('displays toasts pushed via IvToastService and auto-dismisses after lifeMs', () => {
    toastService.success('Customer saved.', 'Saved', { lifeMs: 1000 });
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('.iv-toast-item').length).toBe(1);
    expect(fixture.nativeElement.textContent).toContain('Customer saved.');

    vi.advanceTimersByTime(1000);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('.iv-toast-item').length).toBe(0);
  });

  it('pauses auto-dismiss on mouseenter and resumes on mouseleave', () => {
    toastService.info('Syncing orders...', 'Sync', { lifeMs: 500 });
    fixture.detectChanges();

    const itemElement = fixture.nativeElement.querySelector('.iv-toast-item') as HTMLElement;
    vi.advanceTimersByTime(200);
    itemElement.dispatchEvent(new MouseEvent('mouseenter'));

    vi.advanceTimersByTime(1000);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.iv-toast-item').length).toBe(1);

    itemElement.dispatchEvent(new MouseEvent('mouseleave'));
    vi.advanceTimersByTime(300);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('.iv-toast-item').length).toBe(0);
  });

  it('filters toasts by channel key and dismisses manually', () => {
    fixture.componentRef.setInput('key', 'orders');
    toastService.warning('Global toast');
    toastService.error('Order validation failed', 'Error', { key: 'orders', sticky: true });
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('.iv-toast-item').length).toBe(1);
    expect(fixture.nativeElement.textContent).toContain('Order validation failed');

    const closeButton = fixture.nativeElement.querySelector('.iv-alert__close') as HTMLButtonElement;
    closeButton.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('.iv-toast-item').length).toBe(0);
  });
});
