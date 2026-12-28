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
  type OutputRefSubscription,
  signal,
  TemplateRef,
} from '@angular/core';
import { createOverlayDelayController } from '../overlay';
import { IvTooltipComponent } from './tooltip';
import type { IvTooltipPosition } from './tooltip.types';

let nextTooltipInstanceId = 0;

const DEFAULT_SHOW_DELAY_MS = 200;
const DEFAULT_HIDE_DELAY_MS = 80;
const TOOLTIP_OFFSET_PX = 8;

/**
 * Anchored tooltip directive (`[ivTooltip]`).
 * Displays an `IvTooltipComponent` (backed by `<iv-overlay>`) with plain text or a custom `TemplateRef<void>`.
 */
@Directive({
  selector: '[ivTooltip]',
  standalone: true,
  host: {
    '(mouseenter)': 'onPointerEnter()',
    '(mouseleave)': 'onPointerLeave()',
    '(focusin)': 'onFocusIn()',
    '(focusout)': 'onFocusOut()',
    '[attr.aria-describedby]': 'activeTooltipId()',
  },
})
export class IvTooltipDirective {
  ivTooltip = input<string | TemplateRef<void> | null>(null);
  tooltipPosition = input<IvTooltipPosition>('top');
  tooltipDisabled = input<boolean>(false);
  tooltipShowDelay = input<number>(DEFAULT_SHOW_DELAY_MS);
  tooltipHideDelay = input<number>(DEFAULT_HIDE_DELAY_MS);

  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly applicationRef = inject(ApplicationRef);
  private readonly environmentInjector = inject(EnvironmentInjector);
  private readonly destroyRef = inject(DestroyRef);
  private readonly delayController = createOverlayDelayController(this.destroyRef);

  private readonly tooltipDomId = `iv-tooltip-${++nextTooltipInstanceId}`;
  private componentRef: ComponentRef<IvTooltipComponent> | null = null;
  private closedSubscription: OutputRefSubscription | null = null;

  protected readonly activeTooltipId = signal<string | null>(null);

  constructor() {
    effect(() => {
      const content = this.ivTooltip();
      const hasContent =
        content instanceof TemplateRef || (typeof content === 'string' && Boolean(content.trim()));
      const disabled = this.tooltipDisabled();
      if (!hasContent || disabled) {
        this.hideNow();
        return;
      }

      if (this.componentRef) {
        this.applyContent(this.componentRef, content);
        this.componentRef.setInput('placement', this.tooltipPosition());
        this.componentRef.changeDetectorRef.detectChanges();
      }
    });

    this.destroyRef.onDestroy(() => {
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

  private hasContent(): boolean {
    const content = this.ivTooltip();
    return (
      content instanceof TemplateRef || (typeof content === 'string' && Boolean(content.trim()))
    );
  }

  private applyContent(
    ref: ComponentRef<IvTooltipComponent>,
    content: string | TemplateRef<void>,
  ): void {
    if (content instanceof TemplateRef) {
      ref.setInput('contentTemplate', content);
      ref.setInput('contentText', '');
    } else {
      ref.setInput('contentTemplate', null);
      ref.setInput('contentText', content.trim());
    }
  }

  private scheduleShow(): void {
    this.delayController.clear();
    if (this.tooltipDisabled() || !this.hasContent()) {
      return;
    }
    this.delayController.scheduleShow(this.tooltipShowDelay(), () => {
      this.showNow();
    });
  }

  private scheduleHide(): void {
    this.delayController.clear();
    if (!this.componentRef) {
      return;
    }
    this.delayController.scheduleHide(this.tooltipHideDelay(), () => {
      this.hideNow();
    });
  }

  private showNow(): void {
    const content = this.ivTooltip();
    if (!content || !this.hasContent() || this.tooltipDisabled()) {
      return;
    }

    if (!this.componentRef) {
      const ref = createComponent(IvTooltipComponent, {
        environmentInjector: this.environmentInjector,
      });
      this.applyContent(ref, content);
      ref.setInput('tooltipId', this.tooltipDomId);
      ref.setInput('placement', this.tooltipPosition());
      ref.setInput('offset', TOOLTIP_OFFSET_PX);
      ref.setInput('anchor', this.elementRef.nativeElement);
      ref.setInput('open', true);

      this.closedSubscription = ref.instance.closed.subscribe(() => {
        this.delayController.clear();
        queueMicrotask(() => {
          if (this.componentRef === ref) {
            this.hideNow();
          }
        });
      });

      this.applicationRef.attachView(ref.hostView);
      ref.changeDetectorRef.detectChanges();

      this.componentRef = ref;
      this.activeTooltipId.set(this.tooltipDomId);
    }
  }

  private hideNow(): void {
    this.closedSubscription?.unsubscribe();
    this.closedSubscription = null;
    this.activeTooltipId.set(null);

    if (this.componentRef) {
      this.componentRef.setInput('open', false);
      this.componentRef.changeDetectorRef.detectChanges();
      this.applicationRef.detachView(this.componentRef.hostView);
      this.componentRef.destroy();
      this.componentRef = null;
    }
  }
}
