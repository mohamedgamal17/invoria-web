import { IvBreadcrumbItemComponent } from './breadcrumb-item/breadcrumb-item.component';
import { IvBreadcrumbSeparatorComponent } from './breadcrumb-separator/breadcrumb-separator.component';
import { IvBreadcrumbComponent } from './breadcrumb/breadcrumb.component';

export { IvBreadcrumbComponent } from './breadcrumb/breadcrumb.component';
export { IvBreadcrumbItemComponent } from './breadcrumb-item/breadcrumb-item.component';
export { IvBreadcrumbSeparatorComponent } from './breadcrumb-separator/breadcrumb-separator.component';
export {
  IV_BREADCRUMB_CONTEXT,
  type IvBreadcrumbContext,
  type IvBreadcrumbItemState,
} from './breadcrumb-context';
export type { IvBreadcrumbSeparator } from './breadcrumb.types';

export const IV_BREADCRUMB_COMPONENTS = [
  IvBreadcrumbComponent,
  IvBreadcrumbItemComponent,
  IvBreadcrumbSeparatorComponent,
] as const;
