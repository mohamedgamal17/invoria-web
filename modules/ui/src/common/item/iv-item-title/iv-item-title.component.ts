import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { IvBaseComponent } from '../../base-component/base-component.directive';

/**
 * Primary title slot (`iv-item-title`) inside an item row.
 */
@Component({
  selector: 'iv-item-title',
  standalone: true,
  templateUrl: './iv-item-title.component.html',
  styleUrl: './iv-item-title.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.id]': 'domId() || null',
    '[attr.aria-label]': 'ariaLabel() || null',
  },
})
export class IvItemTitleComponent extends IvBaseComponent {
  protected readonly hostClasses = computed(() =>
    this.extraStyleClass() ? `iv-item-title ${this.extraStyleClass()}` : 'iv-item-title',
  );
}
