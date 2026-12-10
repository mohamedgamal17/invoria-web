export type IvTagTone = 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info';

export type IvTagVariant = 'subtle' | 'solid' | 'outline';

export type IvTagSize = 'xs' | 'sm' | 'md';

export type IvTagRounded = 'md' | 'pill';

export const IV_TAG_ICON_SIZES: Record<IvTagSize, number> = {
  xs: 11,
  sm: 13,
  md: 15,
};
