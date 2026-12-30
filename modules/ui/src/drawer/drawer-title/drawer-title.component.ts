import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable title element (`iv-drawer-title`) inside `<iv-drawer-header>`.
 */
@Component({
  selector: 'iv-drawer-title',
  standalone: true,
  templateUrl: './drawer-title.component.html',
  styleUrl: './drawer-title.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.id]': 'domId() || null',
  },
})
export class IvDrawerTitleComponent extends IvBaseComponent {
  protected readonly hostClasses = computed(() =>
    this.extraStyleClass() ? `iv-drawer-title ${this.extraStyleClass()}` : 'iv-drawer-title',
  );
}
