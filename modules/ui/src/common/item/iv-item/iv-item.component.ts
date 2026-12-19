import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { IvBaseInteractiveComponent } from '../../base-interactive/base-interactive.directive';

export type IvItemVariant = 'default' | 'outlined';

/**
 * Shared composable row primitive (`iv-item`).
 * Compose with `<iv-item-media>`, `<iv-item-content>`, `<iv-item-title>`,
 * `<iv-item-description>`, and `<iv-item-trailing>`.
 */
@Component({
  selector: 'iv-item',
  standalone: true,
  imports: [NgTemplateOutlet],
  templateUrl: './iv-item.component.html',
  styleUrl: './iv-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-item-host',
  },
})
export class IvItemComponent extends IvBaseInteractiveComponent {
  variant = input<IvItemVariant>('default');
  active = input<boolean>(false);
  interactive = input<boolean>(true);

  protected readonly itemClasses = computed(() => {
    const classes = ['iv-item', `iv-item--${this.variant()}`];
    if (this.interactive()) {
      classes.push('iv-item--interactive');
    }
    if (this.active()) {
      classes.push('iv-item--active');
    }
    if (this.disabled()) {
      classes.push('iv-item--disabled');
    }
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });

  protected onItemClick(event: MouseEvent): void {
    event.stopPropagation();
    if (this.disabled()) {
      event.preventDefault();
      return;
    }
    this.handleClick(event);
  }
}
