import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable footer section (`iv-card-footer`) inside `<iv-card>`.
 */
@Component({
  selector: 'iv-card-footer',
  standalone: true,
  templateUrl: './card-footer.component.html',
  styleUrl: './card-footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.id]': 'domId() || null',
  },
})
export class IvCardFooterComponent extends IvBaseComponent {
  protected readonly hostClasses = computed(() =>
    this.extraStyleClass() ? `iv-card-footer ${this.extraStyleClass()}` : 'iv-card-footer',
  );
}
