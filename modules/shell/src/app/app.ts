import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { IvConfirmDialogComponent, IvToastComponent } from '@invoria/ui';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, IvConfirmDialogComponent, IvToastComponent],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  protected readonly title = signal('invoria-web');
}
