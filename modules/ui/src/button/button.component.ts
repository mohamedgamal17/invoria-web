import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { LoaderCircle, LucideAngularModule } from 'lucide-angular';
import { IvBaseInteractiveComponent, type IvIcon } from '../common';
import {
  ICON_SIZES,
  type IvButtonAppearance,
  type IvButtonIconPosition,
  type IvButtonShape,
  type IvButtonSize,
  type IvButtonType,
  type IvButtonVariant,
} from './button.types';

/**
 * Custom Invoria button primitive (`iv-button`).
 * Supports `text` input or projected HTML via `<ng-content />`,
 * Lucide icons (`start`/`end`), loading state, and token-driven styling.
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
  loadingText = input<string>('');
  icon = input<IvIcon | null>(null);
  iconPosition = input<IvButtonIconPosition>('start');
  text = input<string>('');

  type = input<IvButtonType>('button');
  fullWidth = input<boolean>(false);

  protected readonly loaderIcon = LoaderCircle;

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
