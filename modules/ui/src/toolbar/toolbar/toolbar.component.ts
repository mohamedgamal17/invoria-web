import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { IvBaseComponent } from '../../common';

export type IvToolbarVariant = 'plain' | 'card';

/**
 * Composable horizontal toolbar (`iv-toolbar`).
 * Compose with `<iv-toolbar-start>`, `<iv-toolbar-center>`, and `<iv-toolbar-end>`.
 */
@Component({
  selector: 'iv-toolbar',
  standalone: true,
  templateUrl: './toolbar.component.html',
  styleUrl: './toolbar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvToolbarComponent extends IvBaseComponent {
  variant = input<IvToolbarVariant>('card');

  protected readonly hostClasses = computed(() => {
    const classes = ['iv-toolbar', `iv-toolbar--${this.variant()}`];
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });
}
