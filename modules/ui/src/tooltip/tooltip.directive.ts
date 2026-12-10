import { DOCUMENT } from '@angular/common';
import {
  ApplicationRef,
  type ComponentRef,
  createComponent,
  DestroyRef,
  Directive,
  effect,
  ElementRef,
  EnvironmentInjector,
  inject,
  input,
} from '@angular/core';
import { computeAnchoredPosition, IvOverlayStackService } from '../overlay';
import { IvTooltipComponent } from './tooltip.component';
import type { IvTooltipPosition } from './tooltip.types';

let nextTooltipInstanceId = 0;

const DEFAULT_SHOW_DELAY_MS = 200;
const DEFAULT_HIDE_DELAY_MS = 80;
const TOOLTIP_OFFSET_PX = 8;

/**
 * Anchored tooltip directive (`[ivTooltip]`).
 * Displays a portal tooltip on hover or keyboard focus, positions it relative to
 * the host element with viewport collision flipping, and dismisses on Escape.
 */
@Directive({
  selector: '[ivTooltip]',
  standalone: true,
  host: {
    '(mouseenter)': 'onPointerEnter()',
    '(mouseleave)': 'onPointerLeave()',
    '(focusin)': 'onFocusIn()',
    '(focusout)': 'onFocusOut()',
    '[attr.aria-describedby]': 'activeTooltipId',
  },
})
export class IvTooltipDirective {
  ivTooltip = input<string>('');
  tooltipPosition = input<IvTooltipPosition>('top');
  tooltipDisabled = input<boolean>(false);
  tooltipShowDelay = input<number>(DEFAULT_SHOW_DELAY_MS);
  tooltipHideDelay = input<number>(DEFAULT_HIDE_DELAY_MS);

  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly documentRef = inject(DOCUMENT);
  private readonly applicationRef = inject(ApplicationRef);
  private readonly environmentInjector = inject(EnvironmentInjector);
  private readonly destroyRef = inject(DestroyRef);
  private readonly stackService = inject(IvOverlayStackService);

  private readonly tooltipDomId = `iv-tooltip-${++nextTooltipInstanceId}`;
  private componentRef: ComponentRef<IvTooltipComponent> | null = null;
  private showTimer: ReturnType<typeof setTimeout> | null = null;
  private hideTimer: ReturnType<typeof setTimeout> | null = null;
  private escapeListener: ((event: KeyboardEvent) => void) | null = null;

  protected activeTooltipId: string | null = null;

  constructor() {
    effect(() => {
      const text = this.ivTooltip().trim();
      const disabled = this.tooltipDisabled();
      if (!text || disabled) {
        this.hideNow();
        return;
      }

      if (this.componentRef) {
        this.componentRef.setInput('text', text);
        this.componentRef.setInput('placement', this.tooltipPosition());
        this.updatePosition();
      }
    });

    this.destroyRef.onDestroy(() => {
      this.clearTimers();
      this.hideNow();
    });
  }

  protected onPointerEnter(): void {
    this.scheduleShow();
  }

  protected onPointerLeave(): void {
    this.scheduleHide();
  }

  protected onFocusIn(): void {
    this.scheduleShow();
  }

  protected onFocusOut(): void {
    this.scheduleHide();
  }

  private scheduleShow(): void {
    this.clearTimers();
    if (this.tooltipDisabled() || !this.ivTooltip().trim()) {
      return;
    }
    const delay = Math.max(0, this.tooltipShowDelay());
    if (delay === 0) {
      this.showNow();
      return;
    }
    this.showTimer = setTimeout(() => {
      this.showTimer = null;
      this.showNow();
    }, delay);
  }

  private scheduleHide(): void {
    this.clearTimers();
    if (!this.componentRef) {
      return;
    }
    const delay = Math.max(0, this.tooltipHideDelay());
    if (delay === 0) {
      this.hideNow();
      return;
    }
    this.hideTimer = setTimeout(() => {
      this.hideTimer = null;
      this.hideNow();
    }, delay);
  }

  private showNow(): void {
    const text = this.ivTooltip().trim();
    if (!text || this.tooltipDisabled()) {
      return;
    }

    if (!this.componentRef) {
      const ref = createComponent(IvTooltipComponent, {
        environmentInjector: this.environmentInjector,
      });
      ref.setInput('text', text);
      ref.setInput('tooltipId', this.tooltipDomId);
      ref.setInput('placement', this.tooltipPosition());

      this.applicationRef.attachView(ref.hostView);
      this.documentRef.body?.appendChild(ref.location.nativeElement);
      ref.changeDetectorRef.detectChanges();

      this.componentRef = ref;
      this.activeTooltipId = this.tooltipDomId;
      this.stackService.register(this.tooltipDomId);
      this.attachEscapeListener();
    }

    this.updatePosition();
  }

  private hideNow(): void {
    this.detachEscapeListener();
    this.stackService.unregister(this.tooltipDomId);
    this.activeTooltipId = null;

    if (this.componentRef) {
      this.applicationRef.detachView(this.componentRef.hostView);
      this.componentRef.destroy();
      this.componentRef = null;
    }
  }

  private updatePosition(): void {
    if (!this.componentRef) {
      return;
    }

    this.componentRef.changeDetectorRef.detectChanges();
    const panelElement = this.componentRef.instance.getPanelElement();
    if (!panelElement) {
      return;
    }

    const anchorRect = this.elementRef.nativeElement.getBoundingClientRect();
    const panelRect = panelElement.getBoundingClientRect();
    const viewport = {
      width: this.documentRef.defaultView?.innerWidth ?? 1024,
      height: this.documentRef.defaultView?.innerHeight ?? 768,
    };

    const computedPosition = computeAnchoredPosition({
      anchorRect,
      panelSize: { width: panelRect.width || 120, height: panelRect.height || 32 },
      viewportSize: viewport,
      placement: this.tooltipPosition(),
      offset: TOOLTIP_OFFSET_PX,
    });

    this.componentRef.instance.setPosition(computedPosition.top, computedPosition.left);
    this.componentRef.changeDetectorRef.detectChanges();
  }

  private attachEscapeListener(): void {
    if (this.escapeListener || !this.documentRef) {
      return;
    }
    this.escapeListener = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && this.stackService.isTopmost(this.tooltipDomId)) {
        this.clearTimers();
        this.hideNow();
      }
    };
    this.documentRef.addEventListener('keydown', this.escapeListener, true);
  }

  private detachEscapeListener(): void {
    if (this.escapeListener && this.documentRef) {
      this.documentRef.removeEventListener('keydown', this.escapeListener, true);
      this.escapeListener = null;
    }
  }

  private clearTimers(): void {
    if (this.showTimer !== null) {
      clearTimeout(this.showTimer);
      this.showTimer = null;
    }
    if (this.hideTimer !== null) {
      clearTimeout(this.hideTimer);
      this.hideTimer = null;
    }
  }
}
