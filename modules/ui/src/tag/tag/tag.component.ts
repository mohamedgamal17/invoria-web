import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { LucideAngularModule, X } from 'lucide-angular';
import { IvBaseComponent } from '../../common';
import {
  IV_TAG_ICON_SIZES,
  type IvTagRounded,
  type IvTagSize,
  type IvTagTone,
  type IvTagVariant,
} from '../tag.types';

/**
 * Composable semantic tag / status badge primitive (`iv-tag`).
 * Project text, icons, or `<iv-tag-dot />` directly inside `<iv-tag>`.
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
  tone = input<IvTagTone>('neutral');
  variant = input<IvTagVariant>('subtle');
  size = input<IvTagSize>('sm');
  rounded = input<IvTagRounded>('md');
  removable = input<boolean>(false);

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
