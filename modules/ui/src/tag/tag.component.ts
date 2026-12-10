import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { LucideAngularModule, X } from 'lucide-angular';
import { IvBaseComponent, type IvIcon } from '../common';
import {
  IV_TAG_ICON_SIZES,
  type IvTagRounded,
  type IvTagSize,
  type IvTagTone,
  type IvTagVariant,
} from './tag.types';

/**
 * Semantic tag / status badge primitive (`iv-tag`).
 * Supports `tone`, `variant`, `size`, `rounded`, optional indicator `dot` or Lucide `icon`,
 * `value` input or projected content, and optional `removable` action.
 */
@Component({
  selector: 'iv-tag',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './tag.component.html',
  styleUrl: './tag.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvTagComponent extends IvBaseComponent {
  value = input<string>('');
  tone = input<IvTagTone>('neutral');
  variant = input<IvTagVariant>('subtle');
  size = input<IvTagSize>('sm');
  rounded = input<IvTagRounded>('md');
  dot = input<boolean>(false);
  icon = input<IvIcon | null>(null);
  removable = input<boolean>(false);
  removeAriaLabel = input<string>('Remove tag');

  removed = output<void>();

  protected readonly removeIcon = X;
  protected readonly iconSize = computed(() => IV_TAG_ICON_SIZES[this.size()]);

  protected readonly tagClasses = computed(() => {
    const classes = [
      'iv-tag',
      `iv-tag--${this.size()}`,
      `iv-tag--tone-${this.tone()}`,
      `iv-tag--variant-${this.variant()}`,
      `iv-tag--rounded-${this.rounded()}`,
    ];

    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }

    return classes.join(' ');
  });

  protected onRemoveClick(event: MouseEvent): void {
    event.stopPropagation();
    this.removed.emit();
  }
}
