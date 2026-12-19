import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { IvBaseComponent } from '../../base-component/base-component.directive';

/**
 * Secondary muted description slot (`iv-item-description`) inside an item row.
 */
@Component({
  selector: 'iv-item-description',
  standalone: true,
  templateUrl: './iv-item-description.component.html',
  styleUrl: './iv-item-description.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.id]': 'domId() || null',
    '[attr.aria-label]': 'ariaLabel() || null',
  },
})
export class IvItemDescriptionComponent extends IvBaseComponent {
  protected readonly hostClasses = computed(() =>
    this.extraStyleClass()
      ? `iv-item-description ${this.extraStyleClass()}`
      : 'iv-item-description',
  );
}
