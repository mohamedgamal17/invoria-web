import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { IvBaseComponent } from '../common';

export type IvSkeletonVariant = 'rect' | 'circle' | 'text';

/**
 * Composable shimmer loading placeholder primitive (`iv-skeleton`).
 * Supports `rect`, `circle`, and multi-line `text` variants.
 */
@Component({
  selector: 'iv-skeleton',
  standalone: true,
  templateUrl: './skeleton.component.html',
  styleUrl: './skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-skeleton-host',
  },
})
export class IvSkeletonComponent extends IvBaseComponent {
  variant = input<IvSkeletonVariant>('rect');
  width = input<string>('');
  height = input<string>('');
  lines = input<number>(1);
  animated = input<boolean>(true);

  protected readonly lineIndices = computed(() => {
    const count = Math.max(1, Math.floor(this.lines()));
    return Array.from({ length: count }, (_, index) => index);
  });

  protected readonly resolvedWidth = computed(() => {
    const explicit = this.width().trim();
    if (explicit) {
      return explicit;
    }
    return this.variant() === 'circle' ? '2.5rem' : '100%';
  });

  protected readonly resolvedHeight = computed(() => {
    const explicit = this.height().trim();
    if (explicit) {
      return explicit;
    }
    if (this.variant() === 'circle') {
      return this.resolvedWidth();
    }
    if (this.variant() === 'text') {
      return '0.875rem';
    }
    return '1.25rem';
  });

  protected readonly skeletonClasses = computed(() => {
    const classes = ['iv-skeleton', `iv-skeleton--${this.variant()}`];
    if (this.animated()) {
      classes.push('iv-skeleton--animated');
    }
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });

  protected lineWidth(index: number): string {
    const explicit = this.width().trim();
    if (explicit) {
      return explicit;
    }
    const count = this.lineIndices().length;
    if (count > 1 && index === count - 1) {
      return '68%';
    }
    return '100%';
  }
}
