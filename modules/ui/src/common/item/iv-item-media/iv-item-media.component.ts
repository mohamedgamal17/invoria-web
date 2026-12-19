import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { IvBaseComponent } from '../../base-component/base-component.directive';

/**
 * Leading media/icon/avatar slot (`iv-item-media`) for composable item rows.
 */
@Component({
  selector: 'iv-item-media',
  standalone: true,
  templateUrl: './iv-item-media.component.html',
  styleUrl: './iv-item-media.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.id]': 'domId() || null',
    '[attr.aria-label]': 'ariaLabel() || null',
  },
})
export class IvItemMediaComponent extends IvBaseComponent {
  protected readonly hostClasses = computed(() =>
    this.extraStyleClass() ? `iv-item-media ${this.extraStyleClass()}` : 'iv-item-media',
  );
}
