import type { IvSize } from '../common/common.types';
import type { IvOverlayCloseReason } from '../overlay/overlay/overlay.types';

export type IvDrawerPosition = 'left' | 'right' | 'top' | 'bottom' | 'start' | 'end';

export type IvDrawerSize = IvSize | 'full';

export type IvDrawerVariant = 'default' | 'floating' | 'flush';

export type IvDrawerCloseReason = IvOverlayCloseReason | 'close-button';
