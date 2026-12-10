import type { ElementRef } from '@angular/core';

export type IvOverlayMode = 'anchored' | 'drawer' | 'modal';

export type IvOverlayDrawerPlacement = 'left' | 'right' | 'top' | 'bottom';

export type IvOverlayAnchoredPlacement =
  | 'top'
  | 'top-start'
  | 'top-end'
  | 'bottom'
  | 'bottom-start'
  | 'bottom-end'
  | 'left'
  | 'left-start'
  | 'left-end'
  | 'right'
  | 'right-start'
  | 'right-end';

export type IvOverlayPlacement = IvOverlayAnchoredPlacement | 'center';

export type IvOverlayCloseReason = 'outside-click' | 'escape' | 'backdrop' | 'programmatic';

export type IvOverlayAnchor = HTMLElement | ElementRef<HTMLElement>;

export type IvOverlayAnchorWidthMode = 'exact' | 'min';

export type IvOverlayOffset = number | { mainAxis?: number; crossAxis?: number };
