import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  model,
  signal,
  viewChild,
} from '@angular/core';
import { IvBaseOverlayComponent } from '../../common';
import { computeAnchoredPosition } from './overlay-position';
import { IvOverlayStackService } from './overlay-stack.service';
import type {
  IvOverlayAnchor,
  IvOverlayAnchorWidthMode,
  IvOverlayCloseReason,
  IvOverlayLayer,
  IvOverlayOffset,
  IvOverlayPlacement,
} from './overlay.types';

const DEFAULT_CLOSE_DURATION_MS = 150;
let nextOverlayInstanceId = 0;

/**
 * Generic overlay primitive (`iv-overlay`) for building modals, dialogs, drawers,
 * popovers, dropdowns, menus, selects, and flyouts. Portals to `document.body` while
 * open, manages optional backdrop, ref-counted scroll locking, Escape/outside-click
 * dismissal, imperative `show()`/`hide()`/`toggle()`, and viewport-aware anchored
 * positioning whenever an `anchor` is supplied. High-level components own layout and
 * enter/leave animations via `rootStyleClass` and `styleClass`.
 */
@Component({
  selector: 'iv-overlay',
  standalone: true,
  templateUrl: './overlay.component.html',
  styleUrl: './overlay.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvOverlayComponent extends IvBaseOverlayComponent<IvOverlayCloseReason> {
  open = model<boolean>(false);
  anchor = input<IvOverlayAnchor | null | undefined>(null);
  placement = input<IvOverlayPlacement>('bottom-start');
  offset = input<IvOverlayOffset>(8);
  matchAnchorWidth = input<boolean>(false);
  anchorWidthMode = input<IvOverlayAnchorWidthMode>('exact');
  backdrop = input<boolean>(false);
  lockScroll = input<boolean>(false);
  role = input<string>('region');
  ariaModal = input<boolean>(false);
  autoFocus = input<boolean>(false);
  rootStyleClass = input<string>('');
  backdropClass = input<string>('');
  panelId = input<string>('');
  animated = input<boolean>(true);
  closeDuration = input<number>(DEFAULT_CLOSE_DURATION_MS);
  interactive = input<boolean>(true);
  restoreFocus = input<boolean>(true);
  trackViewport = input<boolean>(true);
  unstyled = input<boolean>(false);
  layer = input<IvOverlayLayer>('default');

  private readonly documentRef = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly stackService = inject(IvOverlayStackService);
  private readonly instanceId = `iv-overlay-${++nextOverlayInstanceId}`;

  private readonly overlayRoot = viewChild<ElementRef<HTMLElement>>('overlayRoot');
  private readonly overlayPanel = viewChild<ElementRef<HTMLElement>>('overlayPanel');

  private readonly imperativeAnchor = signal<IvOverlayAnchor | null | undefined>(undefined);

  protected readonly anchoredTop = signal<number | null>(null);
  protected readonly anchoredLeft = signal<number | null>(null);
  protected readonly anchoredWidth = signal<number | null>(null);
  protected readonly resolvedPlacement = signal<IvOverlayPlacement>('bottom-start');
  protected readonly isClosing = signal<boolean>(false);

  private portalRootElement: HTMLElement | null = null;
  private hasScrollLock = false;
  private wasOpen = false;
  private pendingCloseReason: IvOverlayCloseReason | null = null;
  private previouslyFocused: HTMLElement | null = null;
  private positionFrameId: number | null = null;
  private closeTimerId: ReturnType<typeof setTimeout> | null = null;
  private cleanupListeners: (() => void) | null = null;

  protected readonly effectiveAnchor = computed<IvOverlayAnchor | null | undefined>(() => {
    const dynamicAnchor = this.imperativeAnchor();
    return dynamicAnchor !== undefined ? dynamicAnchor : this.anchor();
  });

  protected readonly isAnchored = computed(() => this.resolveAnchorElement() !== null);

  protected readonly rootClasses = computed(() => {
    const classes = ['iv-overlay-root'];
    const activeLayer = this.layer();
    if (activeLayer !== 'default') {
      classes.push(`iv-overlay-root--layer-${activeLayer}`);
    }
    const extraRootClass = this.rootStyleClass().trim();
    if (extraRootClass) {
      classes.push(extraRootClass);
    }
    if (this.isClosing()) {
      classes.push('iv-overlay-root--closing');
    }
    if (!this.animated()) {
      classes.push('iv-overlay-root--no-animation');
    }
    return classes.join(' ');
  });

  protected readonly backdropClasses = computed(() => {
    const classes = ['iv-overlay-backdrop'];
    const extraBackdropClass = this.backdropClass().trim();
    if (extraBackdropClass) {
      classes.push(extraBackdropClass);
    }
    return classes.join(' ');
  });

  protected readonly panelClasses = computed(() => {
    const classes = ['iv-overlay-panel'];
    if (this.isAnchored()) {
      classes.push('iv-overlay-panel--anchored');
    }
    if (!this.interactive()) {
      classes.push('iv-overlay-panel--non-interactive');
    }
    if (this.unstyled()) {
      classes.push('iv-overlay-panel--unstyled');
    }
    const extraClass = this.styleClass().trim();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });

  constructor() {
    super();
    effect(() => {
      const isOpen = this.open();
      const rootRef = this.overlayRoot();
      const panelRef = this.overlayPanel();

      if (isOpen && rootRef && panelRef) {
        if (!this.wasOpen) {
          this.handleOpenTransition(rootRef.nativeElement, panelRef.nativeElement);
        }
      } else if (!isOpen && this.wasOpen) {
        this.handleCloseTransition();
      }
    });

    effect(() => {
      if (!this.open()) {
        return;
      }
      // Track reactive inputs that affect anchored positioning or resolved placement.
      const currentPlacement = this.placement();
      this.offset();
      this.matchAnchorWidth();
      this.anchorWidthMode();

      if (this.isAnchored()) {
        this.scheduleAnchoredReposition();
        if (currentPlacement === 'center') {
          this.resolvedPlacement.set('bottom');
        }
      } else {
        this.anchoredTop.set(null);
        this.anchoredLeft.set(null);
        this.anchoredWidth.set(null);
        this.resolvedPlacement.set(currentPlacement);
      }
    });

    this.destroyRef.onDestroy(() => {
      this.teardownOpenState();
    });
  }

  show(targetAnchor?: IvOverlayAnchor): void {
    if (targetAnchor !== undefined) {
      this.imperativeAnchor.set(targetAnchor);
    }
    this.open.set(true);
  }

  hide(): void {
    this.open.set(false);
  }

  toggle(targetAnchor?: IvOverlayAnchor): void {
    if (targetAnchor !== undefined) {
      this.imperativeAnchor.set(targetAnchor);
    }
    this.open.update((isOpen) => !isOpen);
  }

  protected onBackdropClick(event: MouseEvent): void {
    if (!this.closeOnBackdropClick() || !this.closeOnOutsideClick()) {
      return;
    }
    this.backdropClick.emit(event);
    if (event.defaultPrevented) {
      return;
    }
    this.requestClose('backdrop');
  }

  private requestClose(reason: IvOverlayCloseReason): void {
    if (!this.open()) {
      return;
    }
    this.pendingCloseReason = reason;
    this.open.set(false);
  }

  private handleOpenTransition(rootElement: HTMLElement, panelElement: HTMLElement): void {
    this.clearCloseTimer();
    this.isClosing.set(false);
    this.wasOpen = true;
    this.pendingCloseReason = null;
    this.previouslyFocused =
      this.restoreFocus() && this.documentRef.activeElement instanceof HTMLElement
        ? this.documentRef.activeElement
        : null;

    this.beforeOpen.emit();

    this.portalRootElement = rootElement;
    if (this.documentRef.body && rootElement.parentNode !== this.documentRef.body) {
      this.documentRef.body.appendChild(rootElement);
    }

    this.stackService.register(this.instanceId);

    if (this.lockScroll() && !this.hasScrollLock) {
      this.stackService.acquireScrollLock();
      this.hasScrollLock = true;
    }

    this.attachDocumentListeners(panelElement);

    if (this.isAnchored()) {
      this.updateAnchoredPosition();
    }
    if (this.autoFocus()) {
      panelElement.focus({ preventScroll: true });
    }

    this.opened.emit();
    this.visibleChange.emit(true);
  }

  private handleCloseTransition(): void {
    const reason = this.pendingCloseReason ?? 'programmatic';
    this.pendingCloseReason = null;
    this.wasOpen = false;

    this.beforeClose.emit(reason);

    if (this.cleanupListeners) {
      this.cleanupListeners();
      this.cleanupListeners = null;
    }

    this.stackService.unregister(this.instanceId);

    const durationMs = this.resolveEffectiveCloseDuration();
    if (durationMs <= 0) {
      this.teardownOpenState();
      this.closed.emit(reason);
      this.visibleChange.emit(false);
      return;
    }

    this.clearCloseTimer();
    this.isClosing.set(true);
    this.closeTimerId = setTimeout(() => {
      this.closeTimerId = null;
      this.teardownOpenState();
      this.closed.emit(reason);
      this.visibleChange.emit(false);
    }, durationMs);
  }

  private teardownOpenState(): void {
    this.clearCloseTimer();
    this.isClosing.set(false);
    this.wasOpen = false;

    if (this.positionFrameId !== null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(this.positionFrameId);
      this.positionFrameId = null;
    }

    if (this.cleanupListeners) {
      this.cleanupListeners();
      this.cleanupListeners = null;
    }

    this.stackService.unregister(this.instanceId);

    if (this.hasScrollLock) {
      this.stackService.releaseScrollLock();
      this.hasScrollLock = false;
    }

    if (this.portalRootElement?.parentNode) {
      this.portalRootElement.parentNode.removeChild(this.portalRootElement);
    }
    this.portalRootElement = null;

    if (
      this.restoreFocus() &&
      this.previouslyFocused &&
      typeof this.previouslyFocused.focus === 'function'
    ) {
      this.previouslyFocused.focus({ preventScroll: true });
    }
    this.previouslyFocused = null;
  }

  private clearCloseTimer(): void {
    if (this.closeTimerId !== null) {
      clearTimeout(this.closeTimerId);
      this.closeTimerId = null;
    }
  }

  private resolveEffectiveCloseDuration(): number {
    if (!this.animated()) {
      return 0;
    }
    const configuredDuration = this.closeDuration();
    if (configuredDuration <= 0) {
      return 0;
    }
    const windowRef = this.documentRef.defaultView;
    if (windowRef?.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return 0;
    }
    return configuredDuration;
  }

  private attachDocumentListeners(panelElement: HTMLElement): void {
    if (this.cleanupListeners) {
      this.cleanupListeners();
    }

    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key !== 'Escape' || !this.closeOnEscape()) {
        return;
      }
      if (!this.stackService.isTopmost(this.instanceId)) {
        return;
      }
      this.escapeKeyClose.emit(event);
      if (event.defaultPrevented) {
        return;
      }
      event.stopPropagation();
      this.requestClose('escape');
    };

    const onPointerDown = (event: PointerEvent): void => {
      if (!this.closeOnOutsideClick() || !this.stackService.isTopmost(this.instanceId)) {
        return;
      }
      const target = event.target as Node | null;
      if (!target) {
        return;
      }
      if (panelElement.contains(target)) {
        return;
      }
      const anchorElement = this.resolveAnchorElement();
      if (anchorElement?.contains(target)) {
        return;
      }
      this.outsideClick.emit(event);
      if (event.defaultPrevented) {
        return;
      }
      this.requestClose('outside-click');
    };

    const onViewportChange = (): void => {
      if (this.isAnchored() && this.open()) {
        this.scheduleAnchoredReposition();
      }
    };

    const shouldListenEscape = this.closeOnEscape();
    const shouldListenOutsideClick = this.closeOnOutsideClick();
    const shouldTrackViewport = this.trackViewport() && this.isAnchored();

    if (!shouldListenEscape && !shouldListenOutsideClick && !shouldTrackViewport) {
      return;
    }

    let pointerListenerActive = false;
    if (shouldListenOutsideClick) {
      queueMicrotask(() => {
        if (!this.wasOpen) {
          return;
        }
        this.documentRef.addEventListener('pointerdown', onPointerDown, true);
        pointerListenerActive = true;
      });
    }

    if (shouldListenEscape) {
      this.documentRef.addEventListener('keydown', onKeyDown, true);
    }

    const windowRef = this.documentRef.defaultView;
    if (shouldTrackViewport) {
      windowRef?.addEventListener('resize', onViewportChange, { passive: true });
      windowRef?.addEventListener('scroll', onViewportChange, { capture: true, passive: true });
    }

    this.cleanupListeners = () => {
      if (shouldListenEscape) {
        this.documentRef.removeEventListener('keydown', onKeyDown, true);
      }
      if (pointerListenerActive) {
        this.documentRef.removeEventListener('pointerdown', onPointerDown, true);
      }
      if (shouldTrackViewport) {
        windowRef?.removeEventListener('resize', onViewportChange);
        windowRef?.removeEventListener('scroll', onViewportChange, true);
      }
    };
  }

  private scheduleAnchoredReposition(): void {
    if (this.positionFrameId !== null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(this.positionFrameId);
    }

    if (typeof requestAnimationFrame === 'function') {
      this.positionFrameId = requestAnimationFrame(() => {
        this.positionFrameId = null;
        this.updateAnchoredPosition();
      });
    } else {
      this.updateAnchoredPosition();
    }
  }

  private updateAnchoredPosition(): void {
    const panelElement = this.overlayPanel()?.nativeElement;
    const anchorElement = this.resolveAnchorElement();
    if (!panelElement || !anchorElement) {
      return;
    }

    const anchorRect = anchorElement.getBoundingClientRect();
    if (this.matchAnchorWidth()) {
      this.anchoredWidth.set(Math.round(anchorRect.width));
    } else {
      this.anchoredWidth.set(null);
    }

    const panelRect = panelElement.getBoundingClientRect();
    const panelWidth = panelElement.offsetWidth || panelRect.width;
    const panelHeight = panelElement.offsetHeight || panelRect.height;
    const windowRef = this.documentRef.defaultView;
    const viewportWidth = windowRef?.innerWidth ?? this.documentRef.documentElement.clientWidth;
    const viewportHeight = windowRef?.innerHeight ?? this.documentRef.documentElement.clientHeight;

    const position = computeAnchoredPosition({
      anchorRect,
      panelSize: { width: panelWidth, height: panelHeight },
      viewportSize: { width: viewportWidth, height: viewportHeight },
      placement: this.placement(),
      offset: this.offset(),
    });

    this.anchoredTop.set(position.top);
    this.anchoredLeft.set(position.left);
    this.resolvedPlacement.set(position.placement);
  }

  private resolveAnchorElement(): HTMLElement | null {
    const rawAnchor = this.effectiveAnchor();
    if (!rawAnchor) {
      return null;
    }
    if ('nativeElement' in rawAnchor) {
      return rawAnchor.nativeElement;
    }
    return rawAnchor;
  }
}
