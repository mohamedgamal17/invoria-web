import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable header container (`iv-dialog-header`) inside `<iv-dialog>`.
 */
@Component({
  selector: 'iv-dialog-header',
  standalone: true,
  templateUrl: './dialog-header.component.html',
  styleUrl: './dialog-header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.id]': 'domId() || null',
  },
})
export class IvDialogHeaderComponent extends IvBaseComponent {
  protected readonly hostClasses = computed(() =>
    this.extraStyleClass() ? `iv-dialog-header-slot ${this.extraStyleClass()}` : 'iv-dialog-header-slot',
  );
}
