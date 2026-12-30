import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable description element (`iv-drawer-description`) inside `<iv-drawer-header>`.
 */
@Component({
  selector: 'iv-drawer-description',
  standalone: true,
  templateUrl: './drawer-description.component.html',
  styleUrl: './drawer-description.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.id]': 'domId() || null',
  },
})
export class IvDrawerDescriptionComponent extends IvBaseComponent {
  protected readonly hostClasses = computed(() =>
    this.extraStyleClass()
      ? `iv-drawer-description ${this.extraStyleClass()}`
      : 'iv-drawer-description',
  );
}
