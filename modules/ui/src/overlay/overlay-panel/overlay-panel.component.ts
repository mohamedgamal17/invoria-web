import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  model,
  output,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { LucideAngularModule, X } from 'lucide-angular';
import { IvOverlayComponent } from '../overlay/overlay.component';
import type { IvOverlayCloseReason } from '../overlay/overlay.types';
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
export class IvOverlayPanelComponent {
  open = model<boolean>(false);
  anchor = input<IvOverlayPanelAnchor | null | undefined>(null);
  placement = input<IvOverlayPanelPlacement>('bottom-start');
  offset = input<IvOverlayPanelOffset>(8);
  closeOnOutsideClick = input<boolean>(true);
  closeOnEscape = input<boolean>(true);
  matchAnchorWidth = input<boolean>(false);
  header = input<string>('');
  showCloseIcon = input<boolean>(false);
  ariaLabel = input<string>('');
  closeAriaLabel = input<string>('Close panel');
  styleClass = input<string>('');
  contentStyleClass = input<string>('');

  opened = output<void>();
  closed = output<IvOverlayCloseReason>();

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
