import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { IvBaseComponent, type IvSize } from '../../../common';

/**
 * Composable Invoria form label primitive (`iv-label`).
 * Project content using `<ng-content />`, `<iv-label-icon>`, and `<iv-label-text>`.
 */
@Component({
  selector: 'iv-label',
  standalone: true,
  templateUrl: './label.component.html',
  styleUrl: './label.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvLabelComponent extends IvBaseComponent {
  size = input<IvSize>('md');
  htmlFor = input<string | null>(null);
  required = input<boolean>(false);
  disabled = input<boolean>(false);

  protected readonly labelClasses = computed(() => {
    const classes = ['iv-label', `iv-label--${this.size()}`];

    if (this.required()) {
      classes.push('iv-label--required');
    }
    if (this.disabled()) {
      classes.push('iv-label--disabled');
    }
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }

    return classes.join(' ');
  });
}
