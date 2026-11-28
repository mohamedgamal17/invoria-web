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
  output,
  signal,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import { LucideAngularModule, X } from 'lucide-angular';
import { IvCardComponent } from '../card/card.component';
import { IvOverlayComponent } from '../overlay/overlay/overlay.component';
import type { IvOverlayCloseReason } from '../overlay/overlay/overlay.types';
import type { IvDialogCloseReason, IvDialogPosition, IvDialogSize } from './dialog.types';

const MIN_DIALOG_WIDTH = 280;
const MIN_DIALOG_HEIGHT = 160;
const VIEWPORT_MARGIN = 32;

/**
 * Modal dialog primitive (`iv-dialog`) built on `iv-overlay` and `iv-card`.
 * Supports `visible` two-way binding, `position`, `size`, optional `header`,
 * `closable`, `draggable`, and `resizable`.
 */
@Component({
  selector: 'iv-dialog',
  standalone: true,
  imports: [IvOverlayComponent, IvCardComponent, LucideAngularModule],
  templateUrl: './dialog.component.html',
  styleUrl: './dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class IvDialogComponent {
  visible = model<boolean>(false);
  position = input<IvDialogPosition>('center');
  size = input<IvDialogSize>('md');
  header = input<string>('');
  closable = input<boolean>(true);
  draggable = input<boolean>(false);
  resizable = input<boolean>(false);
  closeOnEscape = input<boolean>(true);
  closeOnOutsideClick = input<boolean>(true);
  ariaLabel = input<string>('');
  closeAriaLabel = input<string>('Close dialog');
  styleClass = input<string>('');

  opened = output<void>();
  closed = output<IvDialogCloseReason>();

  protected readonly closeIcon = X;

  private readonly documentRef = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly dialogSurface = viewChild<ElementRef<HTMLElement>>('dialogSurface');

  protected readonly dragOffset = signal<{ x: number; y: number }>({ x: 0, y: 0 });
  protected readonly isDragging = signal<boolean>(false);
  protected readonly resizedWidth = signal<number | null>(null);
  protected readonly resizedHeight = signal<number | null>(null);
  protected readonly isResizing = signal<boolean>(false);

  private pendingCloseReason: IvDialogCloseReason | null = null;
  private cleanupPointerListeners: (() => void) | null = null;
  private wasVisible = false;

  protected readonly effectiveAriaLabel = computed(() => {
    return this.ariaLabel() || this.header() || 'Dialog';
  });

  protected readonly effectiveCloseOnEscape = computed(() => {
    return this.closable() && this.closeOnEscape();
  });

  protected readonly effectiveCloseOnOutsideClick = computed(() => {
    return this.closable() && this.closeOnOutsideClick();
  });

  protected readonly computedPanelClass = computed(() => {
    const classes = [
      'iv-dialog-panel',
      `iv-dialog-panel--size-${this.size()}`,
      `iv-dialog-panel--pos-${this.position()}`,
    ];
    if (this.resizedWidth() !== null) {
      classes.push('iv-dialog-panel--resized');
    }
    const extraClass = this.styleClass().trim();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });

  protected readonly surfaceTransform = computed(() => {
    const offset = this.dragOffset();
    if (offset.x === 0 && offset.y === 0) {
      return null;
    }
    return `translate3d(${offset.x}px, ${offset.y}px, 0)`;
  });

  constructor() {
    effect(() => {
      const isVisible = this.visible();
      if (isVisible && !this.wasVisible) {
        this.resetInteractiveState();
      } else if (!isVisible && this.wasVisible) {
        this.clearPointerListeners();
        this.isDragging.set(false);
        this.isResizing.set(false);
      }
      this.wasVisible = isVisible;
    });

    this.destroyRef.onDestroy(() => {
      this.clearPointerListeners();
    });
  }

  close(): void {
    if (!this.visible()) {
      return;
    }
    this.pendingCloseReason = 'close-button';
    this.visible.set(false);
  }

  protected onOverlayClosed(reason: IvOverlayCloseReason): void {
    const resolvedReason = this.pendingCloseReason ?? reason;
    this.pendingCloseReason = null;
    this.resetInteractiveState();
    this.closed.emit(resolvedReason);
  }

  private resetInteractiveState(): void {
    this.clearPointerListeners();
    this.isDragging.set(false);
    this.isResizing.set(false);
    this.dragOffset.set({ x: 0, y: 0 });
    this.resizedWidth.set(null);
    this.resizedHeight.set(null);
  }

  protected onDragStart(event: PointerEvent): void {
    if (!this.draggable()) {
      return;
    }
    if (event.pointerType === 'mouse' && event.button !== 0) {
      return;
    }
    const targetElement = event.target as HTMLElement | null;
    if (targetElement?.closest('button, a, input, select, textarea, [data-dialog-no-drag]')) {
      return;
    }

    const surfaceElement = this.dialogSurface()?.nativeElement;
    if (!surfaceElement) {
      return;
    }

    event.preventDefault();
    this.clearPointerListeners();

    const startX = event.clientX;
    const startY = event.clientY;
    const initialOffset = this.dragOffset();
    const initialRect = surfaceElement.getBoundingClientRect();
    const windowRef = this.documentRef.defaultView;
    const viewportWidth = windowRef?.innerWidth ?? this.documentRef.documentElement.clientWidth;
    const viewportHeight = windowRef?.innerHeight ?? this.documentRef.documentElement.clientHeight;

    const minDeltaX = -initialRect.left;
    const maxDeltaX = viewportWidth - initialRect.right;
    const minDeltaY = -initialRect.top;
    const maxDeltaY = viewportHeight - initialRect.bottom;

    this.isDragging.set(true);

    const onPointerMove = (moveEvent: PointerEvent): void => {
      const rawDeltaX = moveEvent.clientX - startX;
      const rawDeltaY = moveEvent.clientY - startY;
      const clampedDeltaX = Math.min(Math.max(rawDeltaX, minDeltaX), maxDeltaX);
      const clampedDeltaY = Math.min(Math.max(rawDeltaY, minDeltaY), maxDeltaY);

      this.dragOffset.set({
        x: Math.round(initialOffset.x + clampedDeltaX),
        y: Math.round(initialOffset.y + clampedDeltaY),
      });
    };

    const onPointerEnd = (): void => {
      this.isDragging.set(false);
      this.clearPointerListeners();
    };

    this.attachDocumentPointerListeners(onPointerMove, onPointerEnd);
  }

  protected onResizeStart(event: PointerEvent): void {
    if (!this.resizable()) {
      return;
    }
    if (event.pointerType === 'mouse' && event.button !== 0) {
      return;
    }

    const surfaceElement = this.dialogSurface()?.nativeElement;
    if (!surfaceElement) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();
    this.clearPointerListeners();

    const startX = event.clientX;
    const startY = event.clientY;
    const initialRect = surfaceElement.getBoundingClientRect();
    const windowRef = this.documentRef.defaultView;
    const viewportWidth = windowRef?.innerWidth ?? this.documentRef.documentElement.clientWidth;
    const viewportHeight = windowRef?.innerHeight ?? this.documentRef.documentElement.clientHeight;

    const maxWidth = Math.max(MIN_DIALOG_WIDTH, viewportWidth - VIEWPORT_MARGIN);
    const maxHeight = Math.max(MIN_DIALOG_HEIGHT, viewportHeight - VIEWPORT_MARGIN);

    this.isResizing.set(true);

    const onPointerMove = (moveEvent: PointerEvent): void => {
      const nextWidth = initialRect.width + (moveEvent.clientX - startX);
      const nextHeight = initialRect.height + (moveEvent.clientY - startY);

      this.resizedWidth.set(Math.round(Math.min(Math.max(nextWidth, MIN_DIALOG_WIDTH), maxWidth)));
      this.resizedHeight.set(
        Math.round(Math.min(Math.max(nextHeight, MIN_DIALOG_HEIGHT), maxHeight)),
      );
    };

    const onPointerEnd = (): void => {
      this.isResizing.set(false);
      this.clearPointerListeners();
    };

    this.attachDocumentPointerListeners(onPointerMove, onPointerEnd);
  }

  private attachDocumentPointerListeners(
    onPointerMove: (event: PointerEvent) => void,
    onPointerEnd: () => void,
  ): void {
    this.documentRef.addEventListener('pointermove', onPointerMove);
    this.documentRef.addEventListener('pointerup', onPointerEnd);
    this.documentRef.addEventListener('pointercancel', onPointerEnd);

    this.cleanupPointerListeners = () => {
      this.documentRef.removeEventListener('pointermove', onPointerMove);
      this.documentRef.removeEventListener('pointerup', onPointerEnd);
      this.documentRef.removeEventListener('pointercancel', onPointerEnd);
    };
  }

  private clearPointerListeners(): void {
    if (this.cleanupPointerListeners) {
      this.cleanupPointerListeners();
      this.cleanupPointerListeners = null;
    }
  }
}
