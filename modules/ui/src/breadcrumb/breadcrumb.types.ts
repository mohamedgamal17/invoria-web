import type { Params } from '@angular/router';
import type { IvIcon } from '../common';

export type IvBreadcrumbSeparator = 'chevron' | 'slash';

export interface IvBreadcrumbItem {
  readonly label: string;
  readonly routerLink?: string | readonly unknown[];
  readonly queryParams?: Params;
  readonly icon?: IvIcon;
  readonly disabled?: boolean;
}

export interface IvBreadcrumbItemTemplateContext {
  readonly $implicit: IvBreadcrumbItem;
  readonly index: number;
  readonly isLast: boolean;
}
