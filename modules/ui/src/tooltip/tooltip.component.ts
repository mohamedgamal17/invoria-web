import { ChangeDetectionStrategy, Component, ElementRef, input, signal, viewChild } from '@angular/core';
import type { IvTooltipPosition } from './tooltip.types';

/**
 * Floating tooltip bubble rendered by `IvTooltipDirective`.
 * Also usable standalone when presenting a static tooltip preview.
 */
@Component({
  selector: 'iv-tooltip',
  standalone: true,
  templateUrl: './tooltip.component.html',
  styleUrl: './tooltip.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvTooltipComponent {
  text = input<string>('');
  tooltipId = input<string>('');
  placement = input<IvTooltipPosition>('top');

  readonly top = signal<number>(-9999);
  readonly left = signal<number>(-9999);

  private readonly panelRef = viewChild<ElementRef<HTMLElement>>('panelRef');

  getPanelElement(): HTMLElement | null {
    return this.panelRef()?.nativeElement ?? null;
  }

  setPosition(nextTop: number, nextLeft: number): void {
    this.top.set(nextTop);
    this.left.set(nextLeft);
  }
}
