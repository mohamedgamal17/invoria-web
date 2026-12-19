import { ChangeDetectionStrategy, Component, computed, contentChild, input } from '@angular/core';
import { LoaderCircle, LucideAngularModule } from 'lucide-angular';
import { IvBaseInteractiveComponent } from '../../common';
import { IvButtonLoadingComponent } from '../button-loading';
import {
  ICON_SIZES,
  type IvButtonAppearance,
  type IvButtonShape,
  type IvButtonSize,
  type IvButtonType,
  type IvButtonVariant,
} from '../button.types';

/**
 * Composable Invoria button primitive (`iv-button`).
 * Project inner content directly via `<ng-content />`, `<iv-button-icon>`,
 * `<iv-button-label>`, and optional `<iv-button-loading>`.
 */
@Component({
  selector: 'iv-button',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvButtonComponent extends IvBaseInteractiveComponent {
  size = input<IvButtonSize>('md');
  variant = input<IvButtonVariant>('primary');
  appearance = input<IvButtonAppearance>('solid');
  shape = input<IvButtonShape>('default');
  type = input<IvButtonType>('button');
  fullWidth = input<boolean>(false);

  private readonly customLoading = contentChild(IvButtonLoadingComponent);

  protected readonly loaderIcon = LoaderCircle;
  protected readonly hasCustomLoading = computed(() => Boolean(this.customLoading()));

  override readonly isDisabled = computed(() => this.disabled() || this.loading());

  protected readonly iconSize = computed(() => ICON_SIZES[this.size()]);

  protected readonly buttonClasses = computed(() => {
    const classes = [
      'iv-btn',
      `iv-btn--${this.size()}`,
      `iv-btn--${this.variant()}`,
      `iv-btn--${this.appearance()}`,
      `iv-btn--shape-${this.shape()}`,
    ];

    if (this.fullWidth()) {
      classes.push('iv-btn--full');
    }
    if (this.loading()) {
      classes.push('iv-btn--loading');
    }
    const extraClass = this.styleClass().trim();
    if (extraClass) {
      classes.push(extraClass);
    }

    return classes.join(' ');
  });

  protected onButtonClick(event: MouseEvent): void {
    event.stopPropagation();
    if (this.isDisabled()) {
      event.preventDefault();
      return;
    }
    this.handleClick(event);
  }
}
