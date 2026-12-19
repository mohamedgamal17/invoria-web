import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { IvBaseComponent } from '../../common';

export type IvPageHeaderVariant = 'plain' | 'card';

/**
 * Composable page header banner (`iv-page-header`).
 * Compose with `<iv-page-header-breadcrumb>`, `<iv-page-header-eyebrow>`,
 * `<iv-page-header-title>`, `<iv-page-header-description>`, and `<iv-page-header-actions>`.
 */
@Component({
  selector: 'iv-page-header',
  standalone: true,
  templateUrl: './page-header.component.html',
  styleUrl: './page-header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvPageHeaderComponent extends IvBaseComponent {
  variant = input<IvPageHeaderVariant>('card');

  protected readonly hostClasses = computed(() => {
    const classes = ['iv-page-header', `iv-page-header--${this.variant()}`];
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });
}
