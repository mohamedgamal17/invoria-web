import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { tap } from 'rxjs/operators';

import { presentApiError } from '@invoria/core';
import { IvToastService } from '@invoria/ui';
import { APP_ERROR_ACTIONS } from './app-error.actions';

/**
 * Root-level error presentation. Lives in the app injector (see
 * `app.config.ts`) so it can inject the shared `IvToastService` and present
 * one toast/navigation per failed API interaction — regardless of which
 * feature or store produced the error.
 */
@Injectable()
export class AppErrorEffects {
  private readonly actions$ = inject(Actions);
  private readonly toastService = inject(IvToastService);
  private readonly router = inject(Router);

  readonly presentError$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(APP_ERROR_ACTIONS.apiError),
        tap(({ error }) => {
          const presentation = presentApiError(error);
          if (presentation.toast.severity === 'warn') {
            this.toastService.warning(presentation.toast.detail, presentation.toast.summary);
          } else {
            this.toastService.error(presentation.toast.detail, presentation.toast.summary);
          }
          if (presentation.routeTarget) {
            void this.router.navigate([presentation.routeTarget]);
          }
        }),
      ),
    { dispatch: false },
  );
}
