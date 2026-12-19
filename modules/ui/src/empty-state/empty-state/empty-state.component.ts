import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { IvBaseComponent } from '../../common';

export type IvEmptyStateVariant = 'default' | 'bordered' | 'card';
export type IvEmptyStateSize = 'sm' | 'md' | 'lg';

/**
 * Composable empty-state placeholder (`iv-empty-state`).
 * Compose with `<iv-empty-media>`, `<iv-empty-title>`, `<iv-empty-description>`,
 * and `<iv-empty-actions>`.
 */
@Component({
  selector: 'iv-empty-state',
  standalone: true,
  templateUrl: './empty-state.component.html',
  styleUrl: './empty-state.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvEmptyStateComponent extends IvBaseComponent {
  variant = input<IvEmptyStateVariant>('default');
  size = input<IvEmptyStateSize>('md');

  protected readonly hostClasses = computed(() => {
    const classes = [
      'iv-empty-state',
      `iv-empty-state--${this.variant()}`,
      `iv-empty-state--${this.size()}`,
    ];
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });
}
