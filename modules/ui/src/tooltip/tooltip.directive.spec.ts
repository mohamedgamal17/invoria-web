import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { IvTooltipDirective } from './tooltip.directive';
import type { IvTooltipPosition } from './tooltip.types';

@Component({
  standalone: true,
  imports: [IvTooltipDirective],
  template: `
    <button
      type="button"
      [ivTooltip]="tooltipText()"
      [tooltipPosition]="position()"
      [tooltipDisabled]="disabled()"
      [tooltipShowDelay]="0"
      [tooltipHideDelay]="0"
    >
      Hover target
    </button>
  `,
})
class TooltipHostComponent {
  tooltipText = signal('View customer details');
  position = signal<IvTooltipPosition>('top');
  disabled = signal(false);
}

describe('IvTooltipDirective', () => {
  let fixture: ComponentFixture<TooltipHostComponent>;
  let buttonElement: HTMLButtonElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TooltipHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TooltipHostComponent);
    fixture.detectChanges();
    buttonElement = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
  });

  afterEach(() => {
    fixture.destroy();
    document.querySelectorAll('.iv-tooltip').forEach((node) => node.remove());
  });

  it('shows tooltip on mouseenter and removes it on mouseleave', () => {
    buttonElement.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();

    const tooltipElement = document.body.querySelector('.iv-tooltip') as HTMLElement;
    expect(tooltipElement).toBeTruthy();
    expect(tooltipElement.textContent?.trim()).toBe('View customer details');
    expect(tooltipElement.getAttribute('role')).toBe('tooltip');
    expect(buttonElement.getAttribute('aria-describedby')).toBe(tooltipElement.id);

    buttonElement.dispatchEvent(new MouseEvent('mouseleave'));
    fixture.detectChanges();

    expect(document.body.querySelector('.iv-tooltip')).toBeNull();
  });

  it('shows on focusin and dismisses on Escape key', () => {
    buttonElement.dispatchEvent(new FocusEvent('focusin'));
    fixture.detectChanges();

    expect(document.body.querySelector('.iv-tooltip')).toBeTruthy();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    fixture.detectChanges();

    expect(document.body.querySelector('.iv-tooltip')).toBeNull();
  });

  it('does not open when disabled or text is empty', () => {
    fixture.componentInstance.disabled.set(true);
    fixture.detectChanges();

    buttonElement.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();
    expect(document.body.querySelector('.iv-tooltip')).toBeNull();

    fixture.componentInstance.disabled.set(false);
    fixture.componentInstance.tooltipText.set('   ');
    fixture.detectChanges();

    buttonElement.dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();
    expect(document.body.querySelector('.iv-tooltip')).toBeNull();
  });

  it('respects show and hide delays', () => {
    vi.useFakeTimers();

    @Component({
      standalone: true,
      imports: [IvTooltipDirective],
      template: `
        <button type="button" ivTooltip="Delayed tip" [tooltipShowDelay]="150" [tooltipHideDelay]="50">
          Target
        </button>
      `,
    })
    class DelayedTooltipHostComponent {}

    const delayedFixture = TestBed.createComponent(DelayedTooltipHostComponent);
    delayedFixture.detectChanges();
    const targetButton = delayedFixture.nativeElement.querySelector('button') as HTMLButtonElement;

    targetButton.dispatchEvent(new MouseEvent('mouseenter'));
    expect(document.body.querySelector('.iv-tooltip')).toBeNull();

    vi.advanceTimersByTime(150);
    delayedFixture.detectChanges();
    expect(document.body.querySelector('.iv-tooltip')?.textContent?.trim()).toBe('Delayed tip');

    targetButton.dispatchEvent(new MouseEvent('mouseleave'));
    vi.advanceTimersByTime(50);
    delayedFixture.detectChanges();
    expect(document.body.querySelector('.iv-tooltip')).toBeNull();

    delayedFixture.destroy();
    vi.useRealTimers();
  });
});
