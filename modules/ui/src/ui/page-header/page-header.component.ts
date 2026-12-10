import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { IvCardComponent } from '../../card';
import { type CompositeIconInput, resolveLucideIcon } from '../_shared/icon-resolver';

/**
 * Page hero banner with eyebrow, title, description, and action slots.
 *
 * @deprecated Composite UI components in `src/ui/` are deprecated and will be
 * removed in a future release. Prefer `<iv-card>` directly in new screens.
 */
@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [IvCardComponent, LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './page-header.component.html',
})
export class PageHeaderComponent {
  title = input.required<string>();
  description = input.required<string>();
  eyebrow = input('Operations');
  eyebrowIcon = input<CompositeIconInput>('');

  protected readonly resolvedEyebrowIcon = computed(() => resolveLucideIcon(this.eyebrowIcon()));
}
