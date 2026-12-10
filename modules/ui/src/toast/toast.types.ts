import type { IvIcon } from '../common';

export type IvToastSeverity = 'info' | 'success' | 'warning' | 'danger' | 'neutral';

export type IvToastPosition =
  | 'top-right'
  | 'top-left'
  | 'bottom-right'
  | 'bottom-left'
  | 'top-center'
  | 'bottom-center';

export interface IvToastOptions {
  id?: string;
  key?: string;
  severity?: IvToastSeverity;
  summary?: string;
  detail: string;
  lifeMs?: number;
  sticky?: boolean;
  closable?: boolean;
  icon?: IvIcon | null;
}

export interface IvToastItem {
  readonly id: string;
  readonly key: string | null;
  readonly severity: IvToastSeverity;
  readonly summary: string;
  readonly detail: string;
  readonly lifeMs: number;
  readonly sticky: boolean;
  readonly closable: boolean;
  readonly icon: IvIcon | null;
}
