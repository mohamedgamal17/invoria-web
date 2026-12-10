export type IvTimelineAlign = 'left' | 'right' | 'alternate';

export type IvTimelineLayout = 'vertical' | 'horizontal';

export interface IvTimelineTemplateContext<TItem = unknown> {
  readonly $implicit: TItem;
  readonly index: number;
  readonly isFirst: boolean;
  readonly isLast: boolean;
}
