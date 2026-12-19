import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable body section (`iv-dialog-body`) inside `<iv-dialog>`.
 */
@Component({
  selector: 'iv-dialog-body',
  standalone: true,
  templateUrl: './dialog-body.component.html',
  styleUrl: './dialog-body.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.id]': 'domId() || null',
  },
})
export class IvDialogBodyComponent extends IvBaseComponent {
  protected readonly hostClasses = computed(() =>
    this.extraStyleClass() ? `iv-dialog-body-slot ${this.extraStyleClass()}` : 'iv-dialog-body-slot',
  );
}
