import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  model,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { LucideAngularModule, X } from 'lucide-angular';
import { IvBaseOverlayComponent } from '../../common';
import { IvOverlayComponent } from '../overlay/overlay.component';
import type { IvOverlayAnchorWidthMode, IvOverlayCloseReason } from '../overlay/overlay.types';
import type {
  IvOverlayPanelAnchor,
  IvOverlayPanelOffset,
  IvOverlayPanelPlacement,
} from './overlay-panel.types';

/**
 * Anchored popover panel primitive (`iv-overlay-panel`).
 * Wraps `iv-overlay` in `anchored` mode with an optional header, close button,
 * footer slot, and imperative `show()`, `hide()`, and `toggle()` helpers.
 */
@Component({
  selector: 'iv-overlay-panel',
  standalone: true,
  imports: [IvOverlayComponent, LucideAngularModule],
  templateUrl: './overlay-panel.component.html',
  styleUrl: './overlay-panel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class IvOverlayPanelComponent extends IvBaseOverlayComponent<IvOverlayCloseReason> {
  open = model<boolean>(false);
  anchor = input<IvOverlayPanelAnchor | null | undefined>(null);
  placement = input<IvOverlayPanelPlacement>('bottom-start');
  offset = input<IvOverlayPanelOffset>(8);
  matchAnchorWidth = input<boolean>(false);
  anchorWidthMode = input<IvOverlayAnchorWidthMode>('exact');
  header = input<string>('');
  showCloseIcon = input<boolean>(false);
  closeAriaLabel = input<string>('Close panel');
  contentStyleClass = input<string>('');

  protected readonly closeIcon = X;

  private readonly imperativeAnchor = signal<IvOverlayPanelAnchor | null | undefined>(undefined);

  protected readonly effectiveAnchor = computed(() => {
    const dynamicAnchor = this.imperativeAnchor();
    return dynamicAnchor !== undefined ? dynamicAnchor : this.anchor();
  });

  protected readonly effectiveAriaLabel = computed(() => {
    return this.ariaLabel() || this.header() || 'Overlay Panel';
  });

  protected readonly computedPanelClass = computed(() => {
    const classes = ['iv-overlay-panel-wrapper'];
    const extraClass = this.styleClass().trim();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });

  protected readonly computedContentClass = computed(() => {
    const classes = ['iv-overlay-panel-content'];
    const extraClass = this.contentStyleClass().trim();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });

  show(targetAnchor?: IvOverlayPanelAnchor): void {
    if (targetAnchor !== undefined) {
      this.imperativeAnchor.set(targetAnchor);
    }
    this.open.set(true);
  }

  hide(): void {
    this.open.set(false);
  }

  toggle(targetAnchor?: IvOverlayPanelAnchor): void {
    if (targetAnchor !== undefined) {
      this.imperativeAnchor.set(targetAnchor);
    }
    this.open.update((isOpen) => !isOpen);
  }

  protected onOverlayClosed(reason: IvOverlayCloseReason): void {
    this.closed.emit(reason);
  }
}
