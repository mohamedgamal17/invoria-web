import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { IvBaseComponent } from '../../../common';

/**
 * Heading label (`iv-option-group-label`) inside `<iv-option-group>`.
 */
@Component({
  selector: 'iv-option-group-label',
  standalone: true,
  templateUrl: './option-group-label.component.html',
  styleUrl: './option-group-label.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.id]': 'domId() || null',
  },
})
export class IvOptionGroupLabelComponent extends IvBaseComponent {
  protected readonly hostClasses = computed(() =>
    this.extraStyleClass()
      ? `iv-option-group-label ${this.extraStyleClass()}`
      : 'iv-option-group-label',
  );
}
