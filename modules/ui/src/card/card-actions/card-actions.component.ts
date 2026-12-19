import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Right-aligned action slot (`iv-card-actions`) inside `<iv-card-header>`.
 */
@Component({
  selector: 'iv-card-actions',
  standalone: true,
  templateUrl: './card-actions.component.html',
  styleUrl: './card-actions.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.id]': 'domId() || null',
  },
})
export class IvCardActionsComponent extends IvBaseComponent {
  protected readonly hostClasses = computed(() =>
    this.extraStyleClass() ? `iv-card-actions ${this.extraStyleClass()}` : 'iv-card-actions',
  );
}
