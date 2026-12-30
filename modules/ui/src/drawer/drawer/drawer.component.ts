import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  model,
  ViewEncapsulation,
} from '@angular/core';
import { LucideAngularModule, X } from 'lucide-angular';
import { IvBaseOverlayComponent } from '../../common';
import { IvOverlayComponent } from '../../overlay/overlay/overlay.component';
import type { IvOverlayCloseReason } from '../../overlay/overlay/overlay.types';
import type {
  IvDrawerCloseReason,
  IvDrawerPosition,
  IvDrawerSize,
  IvDrawerVariant,
} from '../drawer.types';

const DEFAULT_DRAWER_CLOSE_DURATION_MS = 240;

/**
 * Composable drawer primitive (`iv-drawer`) built on `iv-overlay`.
 * Supports all screen edge positions (`left`, `right`, `top`, `bottom`, `start`, `end`),
 * GPU-accelerated slide animations, light/dark semantic tokens, flexible design variants
 * (`default`, `floating`, `flush`), and size presets (`xs`–`xl`, `full`).
 */
@Component({
  selector: 'iv-drawer',
  standalone: true,
  imports: [IvOverlayComponent, LucideAngularModule],
  templateUrl: './drawer.component.html',
  styleUrl: './drawer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class IvDrawerComponent extends IvBaseOverlayComponent<IvDrawerCloseReason> {
  visible = model<boolean>(false);
  position = input<IvDrawerPosition>('right');
  size = input<IvDrawerSize>('md');
  variant = input<IvDrawerVariant>('default');
  backdrop = input<boolean>(true);
  lockScroll = input<boolean>(true);
  closable = input<boolean>(true);
  showHandle = input<boolean>(false);
  closeAriaLabel = input<string>('Close drawer');
  closeDuration = input<number>(DEFAULT_DRAWER_CLOSE_DURATION_MS);

  protected readonly closeIcon = X;

  private pendingCloseReason: IvDrawerCloseReason | null = null;

  protected readonly effectiveAriaLabel = computed(() => {
    return this.ariaLabel() || 'Drawer';
  });

  protected readonly effectiveCloseOnEscape = computed(() => {
    return this.closable() && this.closeOnEscape();
  });

  protected readonly effectiveCloseOnOutsideClick = computed(() => {
    return this.closable() && this.closeOnOutsideClick();
  });

  protected readonly effectiveCloseOnBackdropClick = computed(() => {
    return this.closable() && this.closeOnBackdropClick();
  });

  protected readonly computedRootClass = computed(() => {
    return [
      'iv-drawer-overlay-root',
      `iv-drawer-overlay-root--pos-${this.position()}`,
      `iv-drawer-overlay-root--variant-${this.variant()}`,
    ].join(' ');
  });

  protected readonly computedPanelClass = computed(() => {
    const classes = [
      'iv-drawer-panel',
      `iv-drawer-panel--pos-${this.position()}`,
      `iv-drawer-panel--size-${this.size()}`,
      `iv-drawer-panel--variant-${this.variant()}`,
    ];
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });

  close(): void {
    if (!this.visible()) {
      return;
    }
    this.pendingCloseReason = 'close-button';
    this.visible.set(false);
  }

  protected onOverlayBeforeClose(reason: IvOverlayCloseReason): void {
    this.beforeClose.emit(this.pendingCloseReason ?? reason);
  }

  protected onOverlayClosed(reason: IvOverlayCloseReason): void {
    const resolvedReason = this.pendingCloseReason ?? reason;
    this.pendingCloseReason = null;
    this.closed.emit(resolvedReason);
  }
}
