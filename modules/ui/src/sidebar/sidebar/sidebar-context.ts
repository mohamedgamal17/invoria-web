import { InjectionToken, type Signal } from '@angular/core';
import type { IvSidebarPosition } from './sidebar.types';

/**
 * Context exposed by an ancestor `IvSidebarComponent` so nested primitives
 * (such as `IvTreeItemComponent`) can adapt to collapsed rail mode without
 * creating a direct class dependency.
 */
export interface IvSidebarContext {
  readonly isCollapsed: Signal<boolean>;
  readonly position: Signal<IvSidebarPosition>;
}

export const IV_SIDEBAR_CONTEXT = new InjectionToken<IvSidebarContext>('IV_SIDEBAR_CONTEXT');
