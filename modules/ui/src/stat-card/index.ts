import { IvStatCardComponent } from './stat-card/stat-card.component';
import { IvStatFooterComponent } from './stat-footer/stat-footer.component';
import { IvStatLabelComponent } from './stat-label/stat-label.component';
import { IvStatMediaComponent } from './stat-media/stat-media.component';
import { IvStatTrendComponent } from './stat-trend/stat-trend.component';
import { IvStatValueComponent } from './stat-value/stat-value.component';

export { IvStatCardComponent, type IvStatTone } from './stat-card/stat-card.component';
export { IvStatLabelComponent } from './stat-label/stat-label.component';
export { IvStatValueComponent } from './stat-value/stat-value.component';
export { IvStatTrendComponent } from './stat-trend/stat-trend.component';
export { IvStatMediaComponent } from './stat-media/stat-media.component';
export { IvStatFooterComponent } from './stat-footer/stat-footer.component';

export const IV_STAT_CARD_COMPONENTS = [
  IvStatCardComponent,
  IvStatLabelComponent,
  IvStatValueComponent,
  IvStatTrendComponent,
  IvStatMediaComponent,
  IvStatFooterComponent,
] as const;
