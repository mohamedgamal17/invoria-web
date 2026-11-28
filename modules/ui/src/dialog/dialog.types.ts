import type { IvSize } from '../common/common.types';
import type { IvOverlayCloseReason } from '../overlay/overlay/overlay.types';

export type IvDialogPosition =
  | 'center'
  | 'top'
  | 'bottom'
  | 'left'
  | 'right'
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right';

export type IvDialogSize = IvSize;

export type IvDialogCloseReason = IvOverlayCloseReason | 'close-button';
