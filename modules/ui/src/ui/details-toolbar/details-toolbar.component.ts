import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { ArrowLeft } from 'lucide-angular';
import { IvButtonComponent } from '../../button';
import { IvCardComponent } from '../../card';

/**
 * Standard details page top toolbar with back button and optional page title.
 * When `title` is omitted only the back affordance renders, so pages that own
 * a separate entity header (`app-page-header`) do not duplicate the heading.
 *
 * @deprecated Composite UI components in `src/ui/` are deprecated and will be
 * removed in a future release. Prefer `<iv-card>` and `<iv-button>` directly.
 */
@Component({
  selector: 'app-details-toolbar',
  standalone: true,
  imports: [IvButtonComponent, IvCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './details-toolbar.component.html',
})
export class DetailsToolbarComponent {
  title = input<string>('');
  description = input<string>('');
  backLabel = input<string>('Back');
  back = output<void>();

  protected readonly backIcon = ArrowLeft;
}
