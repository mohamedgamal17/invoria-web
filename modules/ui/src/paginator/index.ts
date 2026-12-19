import { IvPaginatorComponent } from './paginator';
import { IvPaginatorSummaryComponent } from './paginator-summary';

export { IvPaginatorComponent } from './paginator';
export { IvPaginatorSummaryComponent } from './paginator-summary';
export type { IvPaginatorPageEvent, IvPaginatorSummaryTemplateContext } from './paginator.types';

export const IV_PAGINATOR_COMPONENTS = [
  IvPaginatorComponent,
  IvPaginatorSummaryComponent,
] as const;
