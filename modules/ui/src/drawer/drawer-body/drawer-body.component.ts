import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable body section (`iv-drawer-body`) inside `<iv-drawer>`.
 */
@Component({
  selector: 'iv-drawer-body',
  standalone: true,
  templateUrl: './drawer-body.component.html',
  styleUrl: './drawer-body.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.id]': 'domId() || null',
  },
})
export class IvDrawerBodyComponent extends IvBaseComponent {
  protected readonly hostClasses = computed(() =>
    this.extraStyleClass() ? `iv-drawer-body-slot ${this.extraStyleClass()}` : 'iv-drawer-body-slot',
  );
}
