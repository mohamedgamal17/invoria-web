import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable title element (`iv-dialog-title`) inside `<iv-dialog-header>`.
 */
@Component({
  selector: 'iv-dialog-title',
  standalone: true,
  templateUrl: './dialog-title.component.html',
  styleUrl: './dialog-title.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.id]': 'domId() || null',
  },
})
export class IvDialogTitleComponent extends IvBaseComponent {
  protected readonly hostClasses = computed(() =>
    this.extraStyleClass() ? `iv-dialog-title ${this.extraStyleClass()}` : 'iv-dialog-title',
  );
}
