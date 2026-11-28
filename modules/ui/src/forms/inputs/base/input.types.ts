import { IV_ICON_SIZES, type IvIconPosition, type IvSize } from '../../../common/common.types';

export type IvInputSize = IvSize;
export type IvInputIconPosition = IvIconPosition;
export type IvTextInputType = 'text' | 'email' | 'phone' | 'url';
export type IvNumberInputMode = 'integer' | 'decimal';

export const IV_INPUT_ICON_SIZES: Record<IvInputSize, number> = IV_ICON_SIZES;
