import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { IvBaseComponent } from '../../base-component/base-component.directive';

/**
 * Stacked title and description container (`iv-item-content`) inside an item row.
 */
@Component({
  selector: 'iv-item-content',
  standalone: true,
  templateUrl: './iv-item-content.component.html',
  styleUrl: './iv-item-content.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.id]': 'domId() || null',
    '[attr.aria-label]': 'ariaLabel() || null',
  },
})
export class IvItemContentComponent extends IvBaseComponent {
  protected readonly hostClasses = computed(() =>
    this.extraStyleClass() ? `iv-item-content ${this.extraStyleClass()}` : 'iv-item-content',
  );
}
