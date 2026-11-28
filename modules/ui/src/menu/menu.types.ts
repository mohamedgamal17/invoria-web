import type { IvIcon } from '../common/common.types';
import type { IvListBadge, IvListItemVariant } from '../list/list-item/list-item.types';

export interface IvMenuItem {
  id?: string;
  label: string;
  icon?: IvIcon | null;
  badge?: IvListBadge;
  active?: boolean;
  disabled?: boolean;
  separator?: boolean;
  ariaLabel?: string;
  styleClass?: string;
  items?: readonly IvMenuItem[];
  command?: (item: IvMenuItem, event: MouseEvent) => void;
}

export interface IvMenuGroupTemplateContext {
  $implicit: IvMenuItem;
  index: number;
}

export interface IvMenuItemTemplateContext {
  $implicit: IvMenuItem;
  index: number;
}

export interface IvMenuItemSelectEvent {
  item: IvMenuItem;
  index: number;
  originalEvent: MouseEvent;
}

export type IvMenuVariant = IvListItemVariant;
