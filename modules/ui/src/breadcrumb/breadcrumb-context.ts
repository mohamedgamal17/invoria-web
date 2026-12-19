import { InjectionToken, type Signal } from '@angular/core';
import type { IvBreadcrumbSeparator } from './breadcrumb.types';

export interface IvBreadcrumbItemState {
  readonly visible: boolean;
  readonly showSeparator: boolean;
  readonly showEllipsisBefore: boolean;
  readonly isLast: boolean;
}

export interface IvBreadcrumbContext {
  readonly separator: Signal<IvBreadcrumbSeparator>;
  getItemState(item: unknown): IvBreadcrumbItemState;
  expandAll(): void;
  notifyItemClick(item: unknown): void;
}

export const IV_BREADCRUMB_CONTEXT = new InjectionToken<IvBreadcrumbContext>('IV_BREADCRUMB_CONTEXT');
