import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import type { IvIcon } from '../../common/common.types';
import { IvListComponent } from '../list/list.component';
import type { IvListDirection } from '../list/list.types';
import { LIST_ITEM_ICON_SIZE, type IvListBadge, type IvListItemVariant } from './list-item.types';

/**
 * Custom Invoria list item primitive (`iv-list-item`).
 * Renders an interactive item with optional Lucide icon, label, badge,
 * active/disabled states, and `default` / `pill` / `underline` variants.
 */
@Component({
  selector: 'iv-list-item',
  standalone: true,
  imports: [LucideAngularModule],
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
export class IvListItemComponent {
  private readonly parentList = inject(IvListComponent, { optional: true });

  label = input<string>('');
  icon = input<IvIcon | null>(null);
  active = input<boolean>(false);
  disabled = input<boolean>(false);
  badge = input<IvListBadge>(null);
  variant = input<IvListItemVariant | null>(null);
  styleClass = input<string>('');
  ariaLabel = input<string>('');

  itemClick = output<MouseEvent>();

  protected readonly iconSize = LIST_ITEM_ICON_SIZE;

  protected readonly direction = computed<IvListDirection>(
    () => this.parentList?.direction() ?? 'vertical',
  );

  protected readonly isDivided = computed<boolean>(() => this.parentList?.divide() ?? false);

  protected readonly effectiveVariant = computed<IvListItemVariant>(
    () => this.variant() ?? this.parentList?.variant() ?? 'default',
  );

  protected readonly hasBadge = computed<boolean>(() => {
    const badgeValue = this.badge();
    return badgeValue !== null && badgeValue !== undefined && badgeValue !== '';
  });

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
    if (this.disabled()) {
      event.preventDefault();
      return;
    }
    this.itemClick.emit(event);
  }
}
