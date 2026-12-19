import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { IvBaseInteractiveComponent } from '../../common';
import { IvListComponent } from '../list/list.component';
import type { IvListDirection } from '../list/list.types';
import type { IvListItemVariant } from './list-item.types';

/**
 * Composable Invoria list item primitive (`iv-list-item`).
 * Project content using `<iv-list-item-icon>`, `<iv-list-item-label>`,
 * `<iv-list-item-badge>`, `<iv-item>`, or custom HTML.
 */
@Component({
  selector: 'iv-list-item',
  standalone: true,
  templateUrl: './list-item.component.html',
  styleUrl: './list-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'listitem',
    '[class.iv-list-item-host--divided]': 'isDivided()',
    '[class.iv-list-item-host--horizontal]': 'direction() === "horizontal"',
    '[class.iv-list-item-host--vertical]': 'direction() === "vertical"',
  },
})
export class IvListItemComponent extends IvBaseInteractiveComponent {
  private readonly parentList = inject(IvListComponent, { optional: true });

  active = input<boolean>(false);
  variant = input<IvListItemVariant | null>(null);

  protected readonly direction = computed<IvListDirection>(
    () => this.parentList?.direction() ?? 'vertical',
  );

  protected readonly isDivided = computed<boolean>(() => this.parentList?.divide() ?? false);

  protected readonly effectiveVariant = computed<IvListItemVariant>(
    () => this.variant() ?? this.parentList?.variant() ?? 'default',
  );

  protected readonly itemClasses = computed(() => {
    const classes = [
      'iv-list-item',
      `iv-list-item--${this.effectiveVariant()}`,
      `iv-list-item--${this.direction()}`,
    ];

    if (this.active()) {
      classes.push('iv-list-item--active');
    }

    if (this.disabled()) {
      classes.push('iv-list-item--disabled');
    }

    const extraClass = this.styleClass().trim();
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
