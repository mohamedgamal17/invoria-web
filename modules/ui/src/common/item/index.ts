import { IvItemContentComponent } from './iv-item-content/iv-item-content.component';
import { IvItemDescriptionComponent } from './iv-item-description/iv-item-description.component';
import { IvItemMediaComponent } from './iv-item-media/iv-item-media.component';
import { IvItemTrailingComponent } from './iv-item-trailing/iv-item-trailing.component';
import { IvItemComponent } from './iv-item/iv-item.component';
import { IvItemTitleComponent } from './iv-item-title/iv-item-title.component';

export { IvItemComponent, type IvItemVariant } from './iv-item/iv-item.component';
export { IvItemContentComponent } from './iv-item-content/iv-item-content.component';
export { IvItemDescriptionComponent } from './iv-item-description/iv-item-description.component';
export { IvItemMediaComponent } from './iv-item-media/iv-item-media.component';
export { IvItemTitleComponent } from './iv-item-title/iv-item-title.component';
export { IvItemTrailingComponent } from './iv-item-trailing/iv-item-trailing.component';

export const IV_ITEM_COMPONENTS = [
  IvItemComponent,
  IvItemMediaComponent,
  IvItemContentComponent,
  IvItemTitleComponent,
  IvItemDescriptionComponent,
  IvItemTrailingComponent,
] as const;
