import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  effect,
  ElementRef,
  inject,
  input,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { ChevronRight, LucideAngularModule } from 'lucide-angular';
import { TooltipModule } from 'primeng/tooltip';
import { IvBaseInteractiveComponent, type IvIcon } from '../../common';
import { IvOverlayPanelComponent } from '../../overlay/overlay-panel/overlay-panel.component';
import type { IvOverlayAnchoredPlacement } from '../../overlay/overlay/overlay.types';
import { IV_SIDEBAR_CONTEXT } from '../../sidebar/sidebar/sidebar-context';
import { IvTreeComponent } from '../tree/tree.component';
import type { IvTreeConnectorAppearance } from '../tree/tree.types';
import {
  TREE_ITEM_ICON_SIZE,
  TREE_ITEM_TOGGLE_ICON_SIZE,
  type IvTreeItemBadge,
  type IvTreeItemVariant,
} from './tree-item.types';

/**
 * Custom Invoria tree item primitive (`iv-tree-item`).
 * Mirrors `iv-list-item` with recursive subtree nesting, expand/collapse toggle,
 * automatic depth indentation, and `default` / `pill` / `underline` variants.
 * Adapts to collapsed `iv-sidebar` rails by showing tooltips and opening
 * nested subtrees in an anchored `iv-overlay-panel` flyout.
 */
@Component({
  selector: 'iv-tree-item',
  standalone: true,
  imports: [LucideAngularModule, NgTemplateOutlet, TooltipModule, IvOverlayPanelComponent],
  templateUrl: './tree-item.component.html',
  styleUrl: './tree-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'treeitem',
    '[attr.aria-expanded]': 'hasChildren() && !isCollapsedRailItem() ? expanded() : null',
    '[style.--_depth]': 'effectiveDepth()',
    '[style.--_connector-style]': 'showConnector() ? effectiveConnector() : null',
    '[class.iv-tree-item-host--connector]': 'showConnector()',
  },
})
export class IvTreeItemComponent extends IvBaseInteractiveComponent {
  private readonly parentTree = inject(IvTreeComponent, { optional: true });
  private readonly parentItem = inject(IvTreeItemComponent, {
    optional: true,
    skipSelf: true,
  });
  protected readonly sidebarContext = inject(IV_SIDEBAR_CONTEXT, { optional: true });

  private readonly childItems = contentChildren(IvTreeItemComponent, { descendants: false });
  private readonly descendantItems = contentChildren(IvTreeItemComponent, { descendants: true });
  protected readonly itemContentButton =
    viewChild<ElementRef<HTMLButtonElement>>('itemContentButton');

  label = input<string>('');
  icon = input<IvIcon | null>(null);
  active = input<boolean>(false);
  badge = input<IvTreeItemBadge>(null);
  expanded = model<boolean>(false);
  expandable = input<boolean>(false);
  variant = input<IvTreeItemVariant | null>(null);

  expandedChange = output<boolean>();

  protected readonly iconSize = TREE_ITEM_ICON_SIZE;
  protected readonly toggleIconSize = TREE_ITEM_TOGGLE_ICON_SIZE;
  protected readonly chevronIcon = ChevronRight;
  protected readonly flyoutOpen = signal<boolean>(false);

  protected readonly hasChildren = computed<boolean>(
    () => this.expandable() || this.childItems().length > 0,
  );

  protected readonly depth = computed<number>(() => {
    let level = 0;
    let currentParent = this.parentItem;
    while (currentParent) {
      level++;
      currentParent = currentParent.parentItem;
    }
    return level;
  });

  protected readonly isSidebarCollapsed = computed<boolean>(
    () => this.sidebarContext?.isCollapsed() ?? false,
  );

  protected readonly isCollapsedRailItem = computed<boolean>(
    () => this.isSidebarCollapsed() && this.depth() === 0,
  );

  protected readonly isInsideCollapsedFlyout = computed<boolean>(
    () => this.isSidebarCollapsed() && this.depth() > 0,
  );

  protected readonly effectiveDepth = computed<number>(() =>
    this.isInsideCollapsedFlyout() ? Math.max(0, this.depth() - 1) : this.depth(),
  );

  protected readonly effectiveVariant = computed<IvTreeItemVariant>(
    () => this.variant() ?? this.parentTree?.variant() ?? 'default',
  );

  protected readonly effectiveConnector = computed<IvTreeConnectorAppearance>(
    () => this.parentTree?.connectorAppearance() ?? 'none',
  );

  protected readonly showConnector = computed<boolean>(
    () => this.effectiveConnector() !== 'none' && this.effectiveDepth() > 0,
  );

  protected readonly hasActiveDescendant = computed<boolean>(
    () =>
      this.hasChildren() &&
      this.descendantItems().some((descendantItem) => descendantItem.active()),
  );

  protected readonly flyoutPlacement = computed<IvOverlayAnchoredPlacement>(() =>
    this.sidebarContext?.position() === 'end' ? 'left-start' : 'right-start',
  );

  protected readonly tooltipPosition = computed<'left' | 'right'>(() =>
    this.sidebarContext?.position() === 'end' ? 'left' : 'right',
  );

  protected readonly monogram = computed<string>(() => {
    const trimmedLabel = this.label().trim();
    return trimmedLabel ? trimmedLabel.charAt(0).toUpperCase() : '';
  });

  protected readonly hasBadge = computed<boolean>(() => {
    const badgeValue = this.badge();
    return badgeValue !== null && badgeValue !== undefined && badgeValue !== '';
  });

  protected readonly itemClasses = computed(() => {
    const classes = ['iv-tree-item', `iv-tree-item--${this.effectiveVariant()}`];

    if (this.active()) {
      classes.push('iv-tree-item--active');
    }

    if (this.disabled()) {
      classes.push('iv-tree-item--disabled');
    }

    if (this.hasChildren()) {
      classes.push('iv-tree-item--expandable');
    }

    if (this.isCollapsedRailItem()) {
      classes.push('iv-tree-item--collapsed-rail');
    }

    if (this.isCollapsedRailItem() && (this.hasActiveDescendant() || this.flyoutOpen())) {
      classes.push('iv-tree-item--active-ancestor');
    }

    if (this.isCollapsedRailItem() && this.flyoutOpen()) {
      classes.push('iv-tree-item--flyout-open');
    }

    const connector = this.effectiveConnector();
    if (connector !== 'none') {
      classes.push(`iv-tree-item--connector-${connector}`);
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
      if (!this.isCollapsedRailItem() && this.flyoutOpen()) {
        this.flyoutOpen.set(false);
      }
    });
  }

  protected onToggle(event: MouseEvent): void {
    event.stopPropagation();
    if (this.disabled() || !this.hasChildren()) {
      return;
    }
    const nextExpanded = !this.expanded();
    this.expanded.set(nextExpanded);
    this.expandedChange.emit(nextExpanded);
  }

  protected onItemClick(event: MouseEvent): void {
    event.stopPropagation();
    if (this.disabled()) {
      event.preventDefault();
      return;
    }

    if (this.isCollapsedRailItem() && this.hasChildren()) {
      this.flyoutOpen.update((isOpen) => !isOpen);
      this.handleClick(event);
      return;
    }

    this.handleClick(event);

    if (this.isInsideCollapsedFlyout() && !this.hasChildren()) {
      this.closeAncestorFlyout();
    }
  }

  protected onFlyoutOpenChange(isOpen: boolean): void {
    this.flyoutOpen.set(isOpen);
  }

  private closeAncestorFlyout(): void {
    if (this.parentItem) {
      this.parentItem.closeAncestorFlyout();
      return;
    }
    this.flyoutOpen.set(false);
  }
}
