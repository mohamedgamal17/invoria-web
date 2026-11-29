import type { IvIcon } from '../../common/common.types';
import type { IvInputSize } from '../inputs/base/input.types';

export type IvSelectSize = IvInputSize;

export interface IvSelectOption<TValue = unknown> {
  label: string;
  value: TValue;
  disabled?: boolean;
  icon?: IvIcon | null;
  description?: string;
  ariaLabel?: string;
}

export interface IvSelectChangeEvent<TValue = unknown> {
  value: TValue | readonly TValue[] | null;
  selectedOptions: readonly IvSelectOption<TValue>[];
}

export interface IvSelectOptionTemplateContext<TValue = unknown> {
  $implicit: IvSelectOption<TValue>;
  index: number;
  selected: boolean;
  disabled: boolean;
  active: boolean;
}

export interface IvSelectSelectedItemTemplateContext<TValue = unknown> {
  $implicit: IvSelectOption<TValue>;
  index: number;
  remove: () => void;
}

export interface IvSelectValueTemplateContext<TValue = unknown> {
  $implicit: TValue | readonly TValue[] | null;
  selectedOptions: readonly IvSelectOption<TValue>[];
}

export interface IvSelectSummaryTemplateContext<TValue = unknown> {
  $implicit: number;
  selectedOptions: readonly IvSelectOption<TValue>[];
}

export interface IvSelectDropdownIconTemplateContext {
  open: boolean;
}
