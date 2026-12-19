import { IvPageHeaderActionsComponent } from './page-header-actions/page-header-actions.component';
import { IvPageHeaderBreadcrumbComponent } from './page-header-breadcrumb/page-header-breadcrumb.component';
import { IvPageHeaderDescriptionComponent } from './page-header-description/page-header-description.component';
import { IvPageHeaderEyebrowComponent } from './page-header-eyebrow/page-header-eyebrow.component';
import { IvPageHeaderTitleComponent } from './page-header-title/page-header-title.component';
import { IvPageHeaderComponent } from './page-header/page-header.component';

export { IvPageHeaderComponent, type IvPageHeaderVariant } from './page-header/page-header.component';
export { IvPageHeaderEyebrowComponent } from './page-header-eyebrow/page-header-eyebrow.component';
export { IvPageHeaderTitleComponent } from './page-header-title/page-header-title.component';
export { IvPageHeaderDescriptionComponent } from './page-header-description/page-header-description.component';
export { IvPageHeaderActionsComponent } from './page-header-actions/page-header-actions.component';
export { IvPageHeaderBreadcrumbComponent } from './page-header-breadcrumb/page-header-breadcrumb.component';

export const IV_PAGE_HEADER_COMPONENTS = [
  IvPageHeaderComponent,
  IvPageHeaderBreadcrumbComponent,
  IvPageHeaderEyebrowComponent,
  IvPageHeaderTitleComponent,
  IvPageHeaderDescriptionComponent,
  IvPageHeaderActionsComponent,
] as const;
