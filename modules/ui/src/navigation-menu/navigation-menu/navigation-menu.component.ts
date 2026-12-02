import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  effect,
  ElementRef,
  inject,
  input,
  model,
  output,
  signal,
  TemplateRef,
  viewChild,
  ViewEncapsulation,
} from '@angular/core';
import type { IsActiveMatchOptions } from '@angular/router';
import { LucideAngularModule, Menu, X } from 'lucide-angular';
import { IvBaseComponent } from '../../common';
import { IvOverlayComponent } from '../../overlay/overlay/overlay.component';
import { IvOverlayPanelComponent } from '../../overlay/overlay-panel/overlay-panel.component';
import { IV_SIDEBAR_CONTEXT } from '../../sidebar/sidebar/sidebar-context';
import { IvNavigationItemComponent } from '../navigation-item/navigation-item.component';
import {
  IV_NAVIGATION_MENU_CONTEXT,
  type IvNavigationMenuContext,
} from '../navigation-menu-context';
import type {
  IvNavigationDrawerPosition,
  IvNavigationGap,
  IvNavigationGroupTemplateContext,
  IvNavigationItem,
  IvNavigationItemSelectEvent,
  IvNavigationItemTemplateContext,
  IvNavigationItemVariant,
  IvNavigationMobileTriggerTemplateContext,
  IvNavigationOrientation,
  IvNavigationResponsiveMode,
  IvNavigationSubmenuTrigger,
} from './navigation-menu.types';

const DEFAULT_ROUTER_ACTIVE_OPTIONS: IsActiveMatchOptions = {
  paths: 'subset',
  queryParams: 'ignored',
  matrixParams: 'ignored',
  fragment: 'ignored',
};

/**
 * Specialized navigation menu container (`iv-navigation-menu`) designed for
 * horizontal navbars, vertical sidebars (with collapsed rail support via
 * `IV_SIDEBAR_CONTEXT`), dropdown menus, and responsive mobile drawers/popovers.
 * Supports both data-driven `[items]` and declarative `<iv-navigation-item>` projection.
 */
@Component({
  selector: 'iv-navigation-menu',
  standalone: true,
  imports: [
    NgTemplateOutlet,
    LucideAngularModule,
    IvOverlayComponent,
    IvOverlayPanelComponent,
    IvNavigationItemComponent,
  ],
  templateUrl: './navigation-menu.component.html',
  styleUrl: './navigation-menu.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [
    {
      provide: IV_NAVIGATION_MENU_CONTEXT,
      useFactory: (): IvNavigationMenuContext => {
        const menuInstance = inject(IvNavigationMenuComponent);
        return {
          orientation: menuInstance.effectiveOrientation,
          variant: menuInstance.variant,
          isCollapsed: menuInstance.effectiveCollapsed,
          submenuTrigger: menuInstance.submenuTrigger,
          closeOnSelect: menuInstance.closeOnSelect,
          accordion: menuInstance.accordion,
          activeExpandedItemId: menuInstance.activeExpandedItemId,
          closeSubmenusVersion: menuInstance.closeSubmenusVersion,
          notifyItemExpanded: (itemId: string) => {
            menuInstance.activeExpandedItemId.set(itemId);
          },
          notifyItemSelected: (selectionEvent: IvNavigationItemSelectEvent) => {
            menuInstance.itemSelect.emit(selectionEvent);
          },
          requestCloseSubmenus: () => {
            menuInstance.closeSubmenusVersion.update((version) => version + 1);
          },
          closeMobilePanel: () => {
            menuInstance.closeMobile();
          },
        };
      },
    },
  ],
  host: {
    '[class]': 'hostClasses()',
  },
})
export class IvNavigationMenuComponent extends IvBaseComponent {
  private readonly sidebarContext = inject(IV_SIDEBAR_CONTEXT, { optional: true });

  items = input<readonly IvNavigationItem[]>([]);
  orientation = input<IvNavigationOrientation>('vertical');
  gap = input<IvNavigationGap>('xs');
  variant = input<IvNavigationItemVariant>('default');
  collapsed = model<boolean>(false);
  accordion = input<boolean>(false);
  submenuTrigger = input<IvNavigationSubmenuTrigger>('click');
  closeOnSelect = input<boolean>(true);

  responsiveMode = input<IvNavigationResponsiveMode>('none');
  responsiveBreakpoint = input<string>('(max-width: 768px)');
  mobileDrawerPosition = input<IvNavigationDrawerPosition>('left');
  mobileTriggerLabel = input<string>('Menu');
  mobileMenuAriaLabel = input<string>('Toggle navigation menu');
  mobileOpen = model<boolean>(false);
  override ariaLabel = input<string>('Navigation');

  itemTemplate = input<TemplateRef<IvNavigationItemTemplateContext> | null>(null);
  groupTemplate = input<TemplateRef<IvNavigationGroupTemplateContext> | null>(null);
  mobileTriggerTemplate = input<TemplateRef<IvNavigationMobileTriggerTemplateContext> | null>(null);

  itemSelect = output<IvNavigationItemSelectEvent>();
  mobileOpenChange = output<boolean>();

  private readonly projectedItemTemplate =
    contentChild<TemplateRef<IvNavigationItemTemplateContext>>('navigationItem');
  private readonly projectedGroupTemplate =
    contentChild<TemplateRef<IvNavigationGroupTemplateContext>>('navigationGroup');
  private readonly projectedMobileTriggerTemplate =
    contentChild<TemplateRef<IvNavigationMobileTriggerTemplateContext>>('mobileTrigger');

  protected readonly mobileTriggerAnchor =
    viewChild<ElementRef<HTMLElement>>('mobileTriggerAnchor');

  protected readonly menuIcon = Menu;
  protected readonly closeIcon = X;
  protected readonly defaultRouterActiveOptions = DEFAULT_ROUTER_ACTIVE_OPTIONS;

  private readonly isCompactViewport = signal<boolean>(false);
  readonly activeExpandedItemId = signal<string | null>(null);
  readonly closeSubmenusVersion = signal<number>(0);

  protected readonly effectiveItemTemplate =
    computed<TemplateRef<IvNavigationItemTemplateContext> | null>(
      () => this.itemTemplate() ?? this.projectedItemTemplate() ?? null,
    );

  protected readonly effectiveGroupTemplate =
    computed<TemplateRef<IvNavigationGroupTemplateContext> | null>(
      () => this.groupTemplate() ?? this.projectedGroupTemplate() ?? null,
    );

  protected readonly effectiveMobileTriggerTemplate =
    computed<TemplateRef<IvNavigationMobileTriggerTemplateContext> | null>(
      () => this.mobileTriggerTemplate() ?? this.projectedMobileTriggerTemplate() ?? null,
    );

  protected readonly isCompactActive = computed<boolean>(
    () => this.responsiveMode() !== 'none' && this.isCompactViewport(),
  );

  protected readonly usesCompactOverlay = computed<boolean>(
    () =>
      this.isCompactActive() &&
      (this.responsiveMode() === 'popover' || this.responsiveMode() === 'drawer'),
  );

  readonly effectiveOrientation = computed<IvNavigationOrientation>(() =>
    this.isCompactActive() ? 'vertical' : this.orientation(),
  );

  readonly effectiveCollapsed = computed<boolean>(
    () =>
      !this.usesCompactOverlay() &&
      (this.collapsed() || (this.sidebarContext?.isCollapsed() ?? false)),
  );

  protected readonly toggleMobileBound = (): void => {
    this.toggleMobile();
  };

  protected readonly hostClasses = computed(() => {
    const classes = [
      'iv-navigation-menu-host',
      `iv-navigation-menu-host--${this.effectiveOrientation()}`,
    ];
    if (this.isCompactActive()) {
      classes.push('iv-navigation-menu-host--compact');
    }
    return classes.join(' ');
  });

  protected readonly menuClasses = computed(() => {
    const classes = [
      'iv-navigation-menu',
      `iv-navigation-menu--${this.effectiveOrientation()}`,
      `iv-navigation-menu--gap-${this.gap()}`,
    ];

    if (this.effectiveCollapsed()) {
      classes.push('iv-navigation-menu--collapsed');
    }

    const extraClass = this.styleClass().trim();
    if (extraClass) {
      classes.push(extraClass);
    }

    return classes.join(' ');
  });

  constructor() {
    super();

    effect((onCleanup) => {
      const mode = this.responsiveMode();
      const breakpoint = this.responsiveBreakpoint().trim();
      if (
        mode === 'none' ||
        !breakpoint ||
        typeof window === 'undefined' ||
        typeof window.matchMedia !== 'function'
      ) {
        this.isCompactViewport.set(false);
        return;
      }

      const mediaQuery = window.matchMedia(breakpoint);
      this.isCompactViewport.set(mediaQuery.matches);

      const handleMediaChange = (mediaEvent: MediaQueryListEvent): void => {
        this.isCompactViewport.set(mediaEvent.matches);
      };

      mediaQuery.addEventListener('change', handleMediaChange);
      onCleanup(() => {
        mediaQuery.removeEventListener('change', handleMediaChange);
      });
    });

    effect(() => {
      if (!this.usesCompactOverlay() && this.mobileOpen()) {
        this.closeMobile();
      }
    });
  }

  openMobile(): void {
    if (!this.mobileOpen()) {
      this.mobileOpen.set(true);
      this.mobileOpenChange.emit(true);
    }
  }

  closeMobile(): void {
    if (this.mobileOpen()) {
      this.mobileOpen.set(false);
      this.mobileOpenChange.emit(false);
    }
  }

  toggleMobile(): void {
    const nextOpen = !this.mobileOpen();
    this.mobileOpen.set(nextOpen);
    this.mobileOpenChange.emit(nextOpen);
  }

  protected onMobileOpenChange(nextOpen: boolean): void {
    this.mobileOpen.set(nextOpen);
    this.mobileOpenChange.emit(nextOpen);
  }

  protected onDataItemSelect(
    navItem: IvNavigationItem,
    itemIndex: number,
    originalEvent: MouseEvent,
    parentDisabled = false,
  ): void {
    if (parentDisabled || navItem.disabled || navItem.separator || navItem.isGroup) {
      return;
    }

    navItem.command?.(navItem, originalEvent);
    this.itemSelect.emit({ item: navItem, index: itemIndex, originalEvent });

    if (this.closeOnSelect()) {
      this.closeMobile();
    }
  }

  protected hasActiveDescendantItem(navItem: IvNavigationItem): boolean {
    const childItems = navItem.items;
    if (!childItems?.length) {
      return false;
    }
    return childItems.some(
      (childItem) => Boolean(childItem.active) || this.hasActiveDescendantItem(childItem),
    );
  }
}
