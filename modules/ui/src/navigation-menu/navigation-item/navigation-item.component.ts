import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  contentChildren,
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
import {
  RouterLink,
  RouterLinkActive,
  type IsActiveMatchOptions,
  type Params,
} from '@angular/router';
import { ChevronDown, LucideAngularModule } from 'lucide-angular';
import { TooltipModule } from 'primeng/tooltip';
import { IvBaseInteractiveComponent } from '../../common';
import {
  createOverlayDelayController,
  IvOverlayComponent,
  type IvOverlayAnchoredPlacement,
} from '../../overlay';
import { IV_SIDEBAR_CONTEXT } from '../../sidebar/sidebar/sidebar-context';
import { IvNavigationItemLabelComponent } from '../navigation-item-label';
import { IV_NAVIGATION_MENU_CONTEXT } from '../navigation-menu-context';
import type { IvNavigationOrientation } from '../navigation-menu/navigation-menu.types';
import type { IvNavigationItemVariant } from './navigation-item.types';

const DEFAULT_ROUTER_ACTIVE_OPTIONS: IsActiveMatchOptions = {
  paths: 'subset',
  queryParams: 'ignored',
  matrixParams: 'ignored',
  fragment: 'ignored',
};

const HOVER_CLOSE_DELAY_MS = 120;
let nextNavItemInstanceId = 0;

/**
 * Composable navigation item primitive (`iv-navigation-item`).
 * Project `<iv-navigation-item-icon>`, `<iv-navigation-item-label>`,
 * `<iv-navigation-item-badge>`, and nested `<iv-navigation-item>` children.
 */
@Component({
  selector: 'iv-navigation-item',
  standalone: true,
  imports: [
    NgTemplateOutlet,
    RouterLink,
    RouterLinkActive,
    LucideAngularModule,
    TooltipModule,
    IvOverlayComponent,
  ],
  templateUrl: './navigation-item.component.html',
  styleUrl: './navigation-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: {
    role: 'none',
    '[class]': 'hostClasses()',
  },
})
export class IvNavigationItemComponent extends IvBaseInteractiveComponent {
  private readonly destroyRef = inject(DestroyRef);
  private readonly menuContext = inject(IV_NAVIGATION_MENU_CONTEXT, { optional: true });
  private readonly sidebarContext = inject(IV_SIDEBAR_CONTEXT, { optional: true });
  private readonly parentItem = inject(IvNavigationItemComponent, {
    optional: true,
    skipSelf: true,
  });

  private readonly labelSlot = contentChild(IvNavigationItemLabelComponent);
  private readonly childItems = contentChildren(IvNavigationItemComponent, { descendants: false });
  private readonly descendantItems = contentChildren(IvNavigationItemComponent, {
    descendants: true,
  });
  protected readonly interactiveControl = viewChild<ElementRef<HTMLElement>>('interactiveControl');

  private readonly instanceId = `iv-navigation-item-${++nextNavItemInstanceId}`;
  private readonly hoverDelayController = createOverlayDelayController(this.destroyRef);
  private lastCloseSubmenusVersion = 0;

  id = input<string>('');
  active = input<boolean>(false);
  variant = input<IvNavigationItemVariant | null>(null);

  routerLink = input<string | readonly unknown[] | null>(null);
  routerLinkActiveOptions = input<IsActiveMatchOptions>(DEFAULT_ROUTER_ACTIVE_OPTIONS);
  queryParams = input<Params | null>(null);
  fragment = input<string | undefined>(undefined);

  href = input<string | null>(null);
  target = input<string | null>(null);
  rel = input<string | null>(null);

  expanded = model<boolean>(false);
  expandable = input<boolean>(false);
  activeAncestor = input<boolean>(false);
  depth = input<number | null>(null);
  dropdownPlacement = input<IvOverlayAnchoredPlacement | null>(null);

  expandedChange = output<boolean>();
  itemSelect = output<MouseEvent>();

  protected readonly chevronSize = 14;
  protected readonly chevronDownIcon = ChevronDown;
  protected readonly dropdownOpen = signal<boolean>(false);
  private readonly routerActive = signal<boolean>(false);

  protected readonly resolvedId = computed<string>(() => this.id() || this.instanceId);
  protected readonly resolvedLabelText = computed<string>(
    () => this.labelSlot()?.getText() || this.ariaLabel().trim(),
  );

  protected readonly treeDepth = computed<number>(() => {
    let level = 0;
    let currentParent = this.parentItem;
    while (currentParent) {
      level += 1;
      currentParent = currentParent.parentItem;
    }
    return level;
  });

  protected readonly effectiveDepth = computed<number>(() => this.depth() ?? this.treeDepth());

  protected readonly hasChildren = computed<boolean>(
    () => this.expandable() || this.childItems().length > 0,
  );

  protected readonly hasRouterLink = computed<boolean>(() => {
    const linkValue = this.routerLink();
    return linkValue !== null && linkValue !== undefined && linkValue !== '';
  });

  protected readonly hasLink = computed<boolean>(
    () => this.hasRouterLink() || Boolean(this.href()),
  );

  readonly effectiveActive = computed<boolean>(
    () => this.active() || (this.hasRouterLink() && this.routerActive()),
  );

  protected readonly orientation = computed<IvNavigationOrientation>(
    () => this.menuContext?.orientation() ?? 'vertical',
  );

  protected readonly isHorizontalRoot = computed<boolean>(
    () => this.orientation() === 'horizontal' && this.effectiveDepth() === 0,
  );

  protected readonly isCollapsed = computed<boolean>(
    () => this.menuContext?.isCollapsed() ?? this.sidebarContext?.isCollapsed() ?? false,
  );

  protected readonly isCollapsedRailItem = computed<boolean>(
    () => this.orientation() === 'vertical' && this.isCollapsed() && this.effectiveDepth() === 0,
  );

  protected readonly usesOverlaySubmenu = computed<boolean>(
    () => this.hasChildren() && (this.isHorizontalRoot() || this.isCollapsedRailItem()),
  );

  protected readonly isInsideOverlaySubmenu = computed<boolean>(() => {
    if (this.effectiveDepth() > 0 && (this.orientation() === 'horizontal' || this.isCollapsed())) {
      return true;
    }
    let currentParent = this.parentItem;
    while (currentParent) {
      if (currentParent.usesOverlaySubmenu()) {
        return true;
      }
      currentParent = currentParent.parentItem;
    }
    return false;
  });

  protected readonly inlineIndentDepth = computed<number>(() => {
    if (this.orientation() === 'horizontal' || this.isCollapsedRailItem()) {
      return 0;
    }
    if (this.isInsideOverlaySubmenu()) {
      return Math.max(0, this.effectiveDepth() - 1);
    }
    return this.effectiveDepth();
  });

  protected readonly effectiveVariant = computed<IvNavigationItemVariant>(
    () => this.variant() ?? this.menuContext?.variant() ?? 'default',
  );

  protected readonly hasActiveDescendant = computed<boolean>(
    () =>
      this.activeAncestor() ||
      (this.hasChildren() &&
        this.descendantItems().some(
          (descendantItem) => descendantItem !== this && descendantItem.effectiveActive(),
        )),
  );

  protected readonly effectiveDropdownPlacement = computed<IvOverlayAnchoredPlacement>(() => {
    const explicitPlacement = this.dropdownPlacement();
    if (explicitPlacement) {
      return explicitPlacement;
    }
    if (this.isCollapsedRailItem()) {
      return this.sidebarContext?.position() === 'end' ? 'left-start' : 'right-start';
    }
    return 'bottom-start';
  });

  protected readonly tooltipText = computed<string>(() =>
    this.isCollapsedRailItem() && !this.dropdownOpen() ? this.resolvedLabelText() : '',
  );

  protected readonly tooltipPosition = computed<'left' | 'right'>(() =>
    this.sidebarContext?.position() === 'end' ? 'left' : 'right',
  );

  protected readonly effectiveRel = computed<string | null>(() => {
    const explicitRel = this.rel();
    if (explicitRel) {
      return explicitRel;
    }
    return this.target() === '_blank' ? 'noopener noreferrer' : null;
  });

  protected readonly effectiveAriaLabel = computed<string | null>(() => {
    const explicitLabel = this.ariaLabel().trim();
    if (explicitLabel) {
      return explicitLabel;
    }
    if (this.isCollapsedRailItem() && this.resolvedLabelText()) {
      return this.resolvedLabelText();
    }
    return null;
  });

  protected readonly hostClasses = computed(() => {
    const classes = ['iv-navigation-item-host'];
    if (this.isHorizontalRoot()) {
      classes.push('iv-navigation-item-host--horizontal');
    }
    return classes.join(' ');
  });

  protected readonly itemClasses = computed(() => {
    const itemOrientation = this.isHorizontalRoot() ? 'horizontal' : 'vertical';
    const classes = [
      'iv-navigation-item',
      `iv-navigation-item--${this.effectiveVariant()}`,
      `iv-navigation-item--${itemOrientation}`,
    ];

    if (this.effectiveActive()) {
      classes.push('iv-navigation-item--active');
    }

    if (this.hasActiveDescendant() || (this.usesOverlaySubmenu() && this.dropdownOpen())) {
      classes.push('iv-navigation-item--active-ancestor');
    }

    if (this.isDisabled()) {
      classes.push('iv-navigation-item--disabled');
    }

    if (this.hasChildren()) {
      classes.push('iv-navigation-item--expandable');
    }

    if (this.hasLink() && this.hasChildren() && !this.isCollapsedRailItem()) {
      classes.push('iv-navigation-item--with-inline-toggle');
    }

    if (this.isCollapsedRailItem()) {
      classes.push('iv-navigation-item--collapsed-rail');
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
      if (!this.usesOverlaySubmenu() && this.dropdownOpen()) {
        this.dropdownOpen.set(false);
      }
    });

    effect(() => {
      const accordionEnabled = this.menuContext?.accordion() ?? false;
      const activeId = this.menuContext?.activeExpandedItemId() ?? null;
      if (
        accordionEnabled &&
        this.effectiveDepth() === 0 &&
        activeId !== null &&
        activeId !== this.resolvedId() &&
        this.expanded()
      ) {
        this.expanded.set(false);
        this.expandedChange.emit(false);
      }
    });

    effect(() => {
      const closeVersion = this.menuContext?.closeSubmenusVersion() ?? 0;
      if (closeVersion > this.lastCloseSubmenusVersion) {
        this.lastCloseSubmenusVersion = closeVersion;
        if (this.dropdownOpen()) {
          this.dropdownOpen.set(false);
        }
      }
    });
  }

  protected onRouterActiveChange(isActive: boolean): void {
    this.routerActive.set(isActive);
  }

  protected onControlClick(event: MouseEvent): void {
    event.stopPropagation();
    if (this.isDisabled()) {
      event.preventDefault();
      return;
    }

    if (!this.hasLink() && this.hasChildren()) {
      if (this.usesOverlaySubmenu()) {
        this.dropdownOpen.update((isOpen) => !isOpen);
      } else {
        this.toggleInlineExpanded();
      }
      this.handleClick(event);
      return;
    }

    this.handleClick(event);
    this.itemSelect.emit(event);

    if (!this.hasChildren() || this.hasLink()) {
      if (this.isInsideOverlaySubmenu()) {
        this.closeAncestorOverlay();
        this.menuContext?.requestCloseSubmenus();
      } else if (this.usesOverlaySubmenu() && this.dropdownOpen()) {
        this.dropdownOpen.set(false);
      }

      if (this.menuContext?.closeOnSelect()) {
        this.menuContext.closeMobilePanel();
      }
    }
  }

  protected onSubmenuToggleClick(event: MouseEvent): void {
    event.preventDefault();
    event.stopPropagation();
    if (this.isDisabled() || !this.hasChildren()) {
      return;
    }

    if (this.usesOverlaySubmenu()) {
      this.dropdownOpen.update((isOpen) => !isOpen);
      return;
    }
    this.toggleInlineExpanded();
  }

  protected onDropdownOpenChange(isOpen: boolean): void {
    this.dropdownOpen.set(isOpen);
  }

  protected onHoverContainerEnter(): void {
    if (!this.isHorizontalRoot() || !this.hasChildren() || this.isDisabled()) {
      return;
    }
    if (this.menuContext?.submenuTrigger() !== 'hover') {
      return;
    }
    this.hoverDelayController.clear();
    this.dropdownOpen.set(true);
  }

  protected onHoverContainerLeave(): void {
    if (!this.isHorizontalRoot() || !this.hasChildren()) {
      return;
    }
    if (this.menuContext?.submenuTrigger() !== 'hover') {
      return;
    }
    this.hoverDelayController.scheduleHide(HOVER_CLOSE_DELAY_MS, () => {
      this.dropdownOpen.set(false);
    });
  }

  private toggleInlineExpanded(): void {
    const nextExpanded = !this.expanded();
    this.expanded.set(nextExpanded);
    this.expandedChange.emit(nextExpanded);
    if (nextExpanded && this.effectiveDepth() === 0) {
      this.menuContext?.notifyItemExpanded(this.resolvedId());
    }
  }

  private closeAncestorOverlay(): void {
    if (this.parentItem) {
      this.parentItem.closeAncestorOverlay();
      return;
    }
    this.dropdownOpen.set(false);
  }
}
