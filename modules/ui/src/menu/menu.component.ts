import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  input,
  model,
  output,
  TemplateRef,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import { IvListComponent, IvListItemComponent } from '../list';
import {
  IvOverlayPanelComponent,
  type IvOverlayCloseReason,
  type IvOverlayPanelAnchor,
  type IvOverlayPanelOffset,
  type IvOverlayPanelPlacement,
} from '../overlay';
import type {
  IvMenuGroupTemplateContext,
  IvMenuItem,
  IvMenuItemSelectEvent,
  IvMenuItemTemplateContext,
  IvMenuVariant,
} from './menu.types';

/**
 * Anchored menu primitive (`iv-menu`).
 * Composes `iv-overlay-panel` and `iv-list` / `iv-list-item` to render either
 * a data-driven `IvMenuItem[]` list (with optional custom `#menuItem` template)
 * or directly projected menu items.
 */
@Component({
  selector: 'iv-menu',
  standalone: true,
  imports: [NgTemplateOutlet, IvOverlayPanelComponent, IvListComponent, IvListItemComponent],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
})
export class IvMenuComponent {
  open = model<boolean>(false);
  items = input<readonly IvMenuItem[]>([]);
  anchor = input<IvOverlayPanelAnchor | null | undefined>(null);
  placement = input<IvOverlayPanelPlacement>('bottom-start');
  offset = input<IvOverlayPanelOffset>(6);
  matchAnchorWidth = input<boolean>(false);
  closeOnOutsideClick = input<boolean>(true);
  closeOnEscape = input<boolean>(true);
  closeOnSelect = input<boolean>(true);
  variant = input<IvMenuVariant>('default');
  divide = input<boolean>(false);
  ariaLabel = input<string>('Menu');
  styleClass = input<string>('');
  itemTemplate = input<TemplateRef<IvMenuItemTemplateContext> | null>(null);
  groupTemplate = input<TemplateRef<IvMenuGroupTemplateContext> | null>(null);

  opened = output<void>();
  closed = output<IvOverlayCloseReason>();
  itemSelect = output<IvMenuItemSelectEvent>();

  private readonly overlayPanelRef = viewChild.required<IvOverlayPanelComponent>('overlayPanelRef');
  private readonly projectedItemTemplate =
    contentChild<TemplateRef<IvMenuItemTemplateContext>>('menuItem');
  private readonly projectedGroupTemplate =
    contentChild<TemplateRef<IvMenuGroupTemplateContext>>('menuGroup');

  protected readonly effectiveItemTemplate =
    computed<TemplateRef<IvMenuItemTemplateContext> | null>(
      () => this.itemTemplate() ?? this.projectedItemTemplate() ?? null,
    );

  protected readonly effectiveGroupTemplate =
    computed<TemplateRef<IvMenuGroupTemplateContext> | null>(
      () => this.groupTemplate() ?? this.projectedGroupTemplate() ?? null,
    );

  protected readonly computedPanelClass = computed(() => {
    const classes = ['iv-menu-panel'];
    const extraClass = this.styleClass().trim();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });

  show(targetAnchor?: IvOverlayPanelAnchor): void {
    this.overlayPanelRef().show(targetAnchor);
  }

  hide(): void {
    this.overlayPanelRef().hide();
  }

  toggle(targetAnchor?: IvOverlayPanelAnchor): void {
    this.overlayPanelRef().toggle(targetAnchor);
  }

  protected isGroupItem(menuItem: IvMenuItem): boolean {
    return Array.isArray(menuItem.items);
  }

  protected onMenuItemClick(
    item: IvMenuItem,
    index: number,
    originalEvent: MouseEvent,
    parentDisabled = false,
  ): void {
    if (parentDisabled || item.disabled || item.separator || this.isGroupItem(item)) {
      return;
    }

    item.command?.(item, originalEvent);
    this.itemSelect.emit({ item, index, originalEvent });

    if (this.closeOnSelect()) {
      this.hide();
    }
  }
}
