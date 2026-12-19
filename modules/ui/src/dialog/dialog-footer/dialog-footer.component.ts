import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { IvBaseComponent } from '../../common';

/**
 * Composable footer action container (`iv-dialog-footer`) inside `<iv-dialog>`.
 */
@Component({
  selector: 'iv-dialog-footer',
  standalone: true,
  templateUrl: './dialog-footer.component.html',
  styleUrl: './dialog-footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.id]': 'domId() || null',
  },
})
export class IvDialogFooterComponent extends IvBaseComponent {
  protected readonly hostClasses = computed(() =>
    this.extraStyleClass()
      ? `iv-dialog-footer-slot ${this.extraStyleClass()}`
      : 'iv-dialog-footer-slot',
  );
}
