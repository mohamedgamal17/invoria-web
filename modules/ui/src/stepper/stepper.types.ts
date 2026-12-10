import type { IvIcon } from '../common';

export type IvStepValue = string | number;

export type IvStepperOrientation = 'horizontal' | 'vertical';

export type IvStepState = 'pending' | 'active' | 'complete' | 'error';

export interface IvStepBarItem {
  readonly id?: string;
  readonly label: string;
  readonly description?: string;
  readonly icon?: IvIcon;
  readonly state?: IvStepState;
}

export interface IvStepBarClickEvent {
  readonly step: IvStepBarItem;
  readonly index: number;
}

export interface IvStepPanelTemplateContext {
  readonly activateStep: (nextStep: IvStepValue) => void;
}
