import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable header container (`iv-drawer-header`) inside `<iv-drawer>`.
 */
@Component({
  selector: 'iv-drawer-header',
  standalone: true,
  templateUrl: './drawer-header.component.html',
  styleUrl: './drawer-header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.id]': 'domId() || null',
  },
})
export class IvDrawerHeaderComponent extends IvBaseComponent {
  protected readonly hostClasses = computed(() =>
    this.extraStyleClass()
      ? `iv-drawer-header-slot ${this.extraStyleClass()}`
      : 'iv-drawer-header-slot',
  );
}
