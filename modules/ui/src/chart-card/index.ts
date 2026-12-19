import { IvChartActionsComponent } from './chart-actions/chart-actions.component';
import { IvChartCardComponent } from './chart-card/chart-card.component';
import { IvChartDescriptionComponent } from './chart-description/chart-description.component';
import { IvChartEmptyComponent } from './chart-empty/chart-empty.component';
import { IvChartHeaderComponent } from './chart-header/chart-header.component';
import { IvChartTitleComponent } from './chart-title/chart-title.component';

export { IvChartCardComponent } from './chart-card/chart-card.component';
export { IvChartHeaderComponent } from './chart-header/chart-header.component';
export { IvChartTitleComponent } from './chart-title/chart-title.component';
export { IvChartDescriptionComponent } from './chart-description/chart-description.component';
export { IvChartActionsComponent } from './chart-actions/chart-actions.component';
export { IvChartEmptyComponent } from './chart-empty/chart-empty.component';

export const IV_CHART_CARD_COMPONENTS = [
  IvChartCardComponent,
  IvChartHeaderComponent,
  IvChartTitleComponent,
  IvChartDescriptionComponent,
  IvChartActionsComponent,
  IvChartEmptyComponent,
] as const;
