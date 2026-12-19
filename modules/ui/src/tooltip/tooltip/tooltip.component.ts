import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
  TemplateRef,
  ViewEncapsulation,
} from '@angular/core';
import { IvOverlayComponent, type IvOverlayAnchor, type IvOverlayCloseReason } from '../../overlay';
import type { IvTooltipPosition } from '../tooltip.types';

/**
 * Floating tooltip bubble built on `IvOverlayComponent` (`iv-overlay`).
 * Accepts projected `<ng-content />`, plain `contentText`, or a `TemplateRef<void>`.
 * When `anchor` is supplied, renders portaled and viewport-positioned via `iv-overlay`.
 */
@Component({
  selector: 'iv-tooltip',
  standalone: true,
  imports: [NgTemplateOutlet, IvOverlayComponent],
  templateUrl: './tooltip.component.html',
  styleUrl: './tooltip.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class IvTooltipComponent {
  open = input<boolean>(false);
  anchor = input<IvOverlayAnchor | null | undefined>(null);
  contentText = input<string>('');
  contentTemplate = input<TemplateRef<void> | null>(null);
  tooltipId = input<string>('');
  placement = input<IvTooltipPosition>('top');
  offset = input<number>(8);
  animated = input<boolean>(false);

  closed = output<IvOverlayCloseReason>();
}
