import { IvCardActionsComponent } from './card-actions/card-actions.component';
import { IvCardBodyComponent } from './card-body/card-body.component';
import { IvCardDescriptionComponent } from './card-description/card-description.component';
import { IvCardFooterComponent } from './card-footer/card-footer.component';
import { IvCardHeaderComponent } from './card-header/card-header.component';
import { IvCardTitleComponent } from './card-title/card-title.component';
import { IvCardComponent } from './card/card.component';

export { IvCardComponent } from './card/card.component';
export { IvCardHeaderComponent } from './card-header/card-header.component';
export { IvCardTitleComponent } from './card-title/card-title.component';
export { IvCardDescriptionComponent } from './card-description/card-description.component';
export { IvCardActionsComponent } from './card-actions/card-actions.component';
export { IvCardBodyComponent } from './card-body/card-body.component';
export { IvCardFooterComponent } from './card-footer/card-footer.component';
export type { IvCardPadding, IvCardSize, IvCardVariant } from './card.types';

export const IV_CARD_COMPONENTS = [
  IvCardComponent,
  IvCardHeaderComponent,
  IvCardTitleComponent,
  IvCardDescriptionComponent,
  IvCardActionsComponent,
  IvCardBodyComponent,
  IvCardFooterComponent,
] as const;
