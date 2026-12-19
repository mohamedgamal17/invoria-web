import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable description element (`iv-card-description`) inside `<iv-card-header>`.
 */
@Component({
  selector: 'iv-card-description',
  standalone: true,
  templateUrl: './card-description.component.html',
  styleUrl: './card-description.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.id]': 'domId() || null',
  },
})
export class IvCardDescriptionComponent extends IvBaseComponent {
  protected readonly hostClasses = computed(() =>
    this.extraStyleClass() ? `iv-card-description ${this.extraStyleClass()}` : 'iv-card-description',
  );
}
