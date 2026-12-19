import { IvInputPrefixComponent } from './input-prefix';
import { IvInputSuffixComponent } from './input-suffix';
import { IvNumberInputComponent } from './number-input';
import { IvTextInputComponent } from './text-input';

export { IvBaseInputDirective, type IvTextInputType, type IvNumberInputMode } from './base';
export { IvInputPrefixComponent } from './input-prefix';
export { IvInputSuffixComponent } from './input-suffix';
export { IvTextInputComponent } from './text-input';
export { IvNumberInputComponent } from './number-input';

export const IV_INPUT_COMPONENTS = [
  IvTextInputComponent,
  IvNumberInputComponent,
  IvInputPrefixComponent,
  IvInputSuffixComponent,
] as const;
