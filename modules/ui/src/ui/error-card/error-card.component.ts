import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { AlertCircle, LucideAngularModule, RefreshCw } from 'lucide-angular';
import { IvButtonComponent } from '../../button';
import { IvCardComponent } from '../../card';

/**
 * Standard inline error card with retry button shared across details and container pages.
 *
 * @deprecated Composite UI components in `src/ui/` are deprecated and will be
 * removed in a future release. Prefer `<iv-card>` and `<iv-button>` directly.
 */
@Component({
  selector: 'app-error-card',
  standalone: true,
  imports: [IvCardComponent, IvButtonComponent, LucideAngularModule],
  styleUrl: '../_shared/composite-patterns.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './error-card.component.html',
})
export class ErrorCardComponent {
  title = input.required<string>();
  message = input.required<string>();
  retryLabel = input('Retry');
  retry = output<void>();

  protected readonly alertIcon = AlertCircle;
  protected readonly refreshIcon = RefreshCw;
}
