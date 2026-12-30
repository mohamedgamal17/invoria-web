import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable footer action container (`iv-drawer-footer`) inside `<iv-drawer>`.
 */
@Component({
  selector: 'iv-drawer-footer',
  standalone: true,
  templateUrl: './drawer-footer.component.html',
  styleUrl: './drawer-footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.id]': 'domId() || null',
  },
})
export class IvDrawerFooterComponent extends IvBaseComponent {
  protected readonly hostClasses = computed(() =>
    this.extraStyleClass()
      ? `iv-drawer-footer-slot ${this.extraStyleClass()}`
      : 'iv-drawer-footer-slot',
  );
}
