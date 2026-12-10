import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Inbox, LucideAngularModule } from 'lucide-angular';
import { IvCardComponent } from '../../card';
import { type CompositeIconInput, resolveLucideIcon } from '../_shared/icon-resolver';

/**
 * Zero-data placeholder with icon, title, description, and action slot.
 *
 * @deprecated Composite UI components in `src/ui/` are deprecated and will be
 * removed in a future release. Prefer `<iv-card>` directly in new screens.
 */
@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [IvCardComponent, LucideAngularModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './empty-state.component.html',
})
export class EmptyStateComponent {
  icon = input<CompositeIconInput>(Inbox);
  title = input.required<string>();
  description = input.required<string>();

  protected readonly resolvedIcon = computed(() => resolveLucideIcon(this.icon(), Inbox));
}
