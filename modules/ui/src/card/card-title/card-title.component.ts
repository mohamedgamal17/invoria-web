import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable title element (`iv-card-title`) inside `<iv-card-header>`.
 */
@Component({
  selector: 'iv-card-title',
  standalone: true,
  templateUrl: './card-title.component.html',
  styleUrl: './card-title.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.id]': 'domId() || null',
  },
})
export class IvCardTitleComponent extends IvBaseComponent {
  protected readonly hostClasses = computed(() =>
    this.extraStyleClass() ? `iv-card-title ${this.extraStyleClass()}` : 'iv-card-title',
  );
}
