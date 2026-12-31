import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { outputToObservable } from '@angular/core/rxjs-interop';
import { NameFilterPanelComponent } from './name-filter-panel.component';

describe('NameFilterPanelComponent', () => {
  let fixture: ComponentFixture<NameFilterPanelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NameFilterPanelComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(NameFilterPanelComponent);
    fixture.detectChanges();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders iv-table-filter, iv-label, iv-text-input, and clear iv-button', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('iv-table-filter')).not.toBeNull();
    expect(element.querySelector('iv-label')).not.toBeNull();
    expect(element.querySelector('iv-text-input')).not.toBeNull();
    expect(element.querySelector('iv-button')).not.toBeNull();
  });

  it('debounces filtersChange for name input', async () => {
    vi.useFakeTimers();

    const emissions: Array<{ name: string }> = [];
    const subscription = outputToObservable(fixture.componentInstance.filtersChange).subscribe(
      (filter) => emissions.push(filter),
    );

    fixture.componentInstance.onNameInput('x');
    fixture.componentInstance.onNameInput('xy');
    expect(emissions.length).toBe(0);

    await vi.advanceTimersByTimeAsync(700);
    expect(emissions.length).toBe(1);
    expect(emissions[0]?.name).toBe('xy');

    subscription.unsubscribe();
  });

  it('emits clearFilters when the clear button is clicked', () => {
    fixture.componentRef.setInput('name', 'widget');
    fixture.detectChanges();

    let clearCount = 0;
    fixture.componentInstance.clearFilters.subscribe(() => {
      clearCount += 1;
    });

    const clearButton = (fixture.nativeElement as HTMLElement).querySelector('iv-button button') as
      | HTMLButtonElement
      | undefined;
    clearButton?.click();

    expect(clearCount).toBe(1);
  });
});
