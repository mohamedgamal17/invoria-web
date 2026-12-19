import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable description element (`iv-dialog-description`) inside `<iv-dialog-header>`.
 */
@Component({
  selector: 'iv-dialog-description',
  standalone: true,
  templateUrl: './dialog-description.component.html',
  styleUrl: './dialog-description.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.id]': 'domId() || null',
  },
})
export class IvDialogDescriptionComponent extends IvBaseComponent {
  protected readonly hostClasses = computed(() =>
    this.extraStyleClass()
      ? `iv-dialog-description ${this.extraStyleClass()}`
      : 'iv-dialog-description',
  );
}
