import { IvTagDotComponent } from './tag-dot/tag-dot.component';
import { IvTagComponent } from './tag/tag.component';

export { IvTagComponent } from './tag/tag.component';
export { IvTagDotComponent } from './tag-dot/tag-dot.component';
export {
  IV_TAG_ICON_SIZES,
  type IvTagRounded,
  type IvTagSize,
  type IvTagTone,
  type IvTagVariant,
} from './tag.types';

export const IV_TAG_COMPONENTS = [IvTagComponent, IvTagDotComponent] as const;
