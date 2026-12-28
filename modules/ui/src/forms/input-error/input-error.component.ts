import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { CircleAlert, LucideAngularModule } from 'lucide-angular';
import { IvBaseComponent, type IvSize } from '../../common';

const INPUT_ERROR_ICON_SIZES: Record<IvSize, number> = {
  xs: 12,
  sm: 13,
  md: 14,
  lg: 15,
  xl: 16,
};

/**
 * Lightweight inline input validation error message (`iv-input-error`).
 * Renders compact danger text directly beneath a form control without alert box styling.
 */
@Component({
  selector: 'iv-input-error',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './input-error.component.html',
  styleUrl: './input-error.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvInputErrorComponent extends IvBaseComponent {
  size = input<IvSize>('xs');
  showIcon = input<boolean>(false);

  protected readonly alertIcon = CircleAlert;
  protected readonly iconSize = computed(() => INPUT_ERROR_ICON_SIZES[this.size()]);

  protected readonly errorClasses = computed(() => {
    const classes = ['iv-input-error', `iv-input-error--${this.size()}`];
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });
}
