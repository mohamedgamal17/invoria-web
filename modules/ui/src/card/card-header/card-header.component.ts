import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable header section (`iv-card-header`) inside `<iv-card>`.
 * Automatically arranges `<iv-card-title>` + `<iv-card-description>` alongside `<iv-card-actions>`.
 */
@Component({
  selector: 'iv-card-header',
  standalone: true,
  templateUrl: './card-header.component.html',
  styleUrl: './card-header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.id]': 'domId() || null',
    '[attr.aria-label]': 'ariaLabel() || null',
  },
})
export class IvCardHeaderComponent extends IvBaseComponent {
  protected readonly hostClasses = computed(() =>
    this.extraStyleClass() ? `iv-card-header ${this.extraStyleClass()}` : 'iv-card-header',
  );
}
