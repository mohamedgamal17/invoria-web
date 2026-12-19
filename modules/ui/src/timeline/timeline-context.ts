import { InjectionToken } from '@angular/core';

export interface IvTimelineContext {
  readonly isLastItem: (item: unknown) => boolean;
}

export const IV_TIMELINE_CONTEXT = new InjectionToken<IvTimelineContext>('IV_TIMELINE_CONTEXT');
