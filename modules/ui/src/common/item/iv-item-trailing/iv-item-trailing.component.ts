import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { IvBaseComponent } from '../../base-component/base-component.directive';

/**
 * Right-aligned trailing slot (`iv-item-trailing`) for badges, counts, shortcuts, or actions.
 */
@Component({
  selector: 'iv-item-trailing',
  standalone: true,
  templateUrl: './iv-item-trailing.component.html',
  styleUrl: './iv-item-trailing.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.id]': 'domId() || null',
    '[attr.aria-label]': 'ariaLabel() || null',
  },
})
export class IvItemTrailingComponent extends IvBaseComponent {
  protected readonly hostClasses = computed(() =>
    this.extraStyleClass() ? `iv-item-trailing ${this.extraStyleClass()}` : 'iv-item-trailing',
  );
}
