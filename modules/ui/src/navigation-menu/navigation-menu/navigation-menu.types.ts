import type { IsActiveMatchOptions, Params } from '@angular/router';
import type { IvIcon, IvSize } from '../../common/common.types';
import { IV_ICON_SIZES } from '../../common/common.types';

export type IvNavigationOrientation = 'horizontal' | 'vertical';
export type IvNavigationGap = 'none' | IvSize;
export type IvNavigationItemVariant = 'default' | 'pill' | 'underline';
export type IvNavigationSubmenuTrigger = 'click' | 'hover';
export type IvNavigationResponsiveMode = 'none' | 'popover' | 'drawer' | 'vertical';
export type IvNavigationDrawerPosition = 'left' | 'right';
export type IvNavigationBadge = string | number | null;

export const NAVIGATION_ITEM_ICON_SIZE = IV_ICON_SIZES.md;

/**
 * Data-driven item model consumed by `IvNavigationMenuComponent` (`iv-navigation-menu`).
 * Supports links (`routerLink` / `href`), command actions, groups, separators, and nested submenus.
 */
export interface IvNavigationItem {
  id?: string;
  label: string;
  icon?: IvIcon | null;
  badge?: IvNavigationBadge;
  routerLink?: string | readonly unknown[] | null;
  routerLinkActiveOptions?: IsActiveMatchOptions;
  queryParams?: Params | null;
  fragment?: string;
  href?: string | null;
  target?: string | null;
  rel?: string | null;
  active?: boolean;
  disabled?: boolean;
  expanded?: boolean;
  separator?: boolean;
  isGroup?: boolean;
  ariaLabel?: string;
  styleClass?: string;
  items?: readonly IvNavigationItem[];
  command?: (item: IvNavigationItem, event: MouseEvent) => void;
}

export interface IvNavigationItemSelectEvent {
  item: IvNavigationItem;
  index: number;
  originalEvent: MouseEvent;
}

export interface IvNavigationItemTemplateContext {
  $implicit: IvNavigationItem;
  index: number;
  depth: number;
}

export interface IvNavigationGroupTemplateContext {
  $implicit: IvNavigationItem;
  index: number;
}

export interface IvNavigationMobileTriggerTemplateContext {
  $implicit: boolean;
  toggle: () => void;
}
