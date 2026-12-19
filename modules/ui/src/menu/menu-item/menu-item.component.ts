import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { IvBaseInteractiveComponent } from '../../common';
import { IV_MENU_CONTEXT, IV_MENU_GROUP_CONTEXT } from '../menu-context';

/**
 * Composable menu action item (`iv-menu-item`) inside `<iv-menu>`.
 * Project text or `IV_ITEM_COMPONENTS` (`iv-item-media`, `iv-item-title`, `iv-item-trailing`).
 */
@Component({
  selector: 'iv-menu-item',
  standalone: true,
  templateUrl: './menu-item.component.html',
  styleUrl: './menu-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    role: 'none',
  },
})
export class IvMenuItemComponent extends IvBaseInteractiveComponent {
  private readonly menuContext = inject(IV_MENU_CONTEXT, { optional: true });
  private readonly groupContext = inject(IV_MENU_GROUP_CONTEXT, { optional: true });

  active = input<boolean>(false);

  selected = output<MouseEvent>();

  protected readonly effectiveDisabled = computed(
    () => this.disabled() || (this.groupContext?.disabled() ?? false),
  );

  protected readonly itemClasses = computed(() => {
    const classes = ['iv-menu-item'];
    if (this.active()) {
      classes.push('iv-menu-item--active');
    }
    if (this.effectiveDisabled()) {
      classes.push('iv-menu-item--disabled');
    }
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });

  protected onItemClick(event: MouseEvent): void {
    event.stopPropagation();
    if (this.effectiveDisabled()) {
      event.preventDefault();
      return;
    }
    this.handleClick(event);
    this.selected.emit(event);
    this.menuContext?.notifyItemSelected(this, event);
    if (this.menuContext?.closeOnSelect()) {
      this.menuContext.closeMenu();
    }
  }
}
