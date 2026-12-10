import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ElementRef,
  inject,
  viewChild,
} from '@angular/core';
import { IvBaseComponent } from '../../common';
import { IV_TABS_CONTEXT } from '../tabs-context';

/**
 * Horizontal tab list container (`iv-tab-list`) providing WAI-ARIA `tablist`
 * semantics and roving keyboard navigation (`ArrowLeft`, `ArrowRight`, `Home`, `End`).
 */
@Component({
  selector: 'iv-tab-list',
  standalone: true,
  templateUrl: './tab-list.component.html',
  styleUrl: './tab-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvTabListComponent extends IvBaseComponent {
  private readonly tabsContext = inject(IV_TABS_CONTEXT, { optional: true });
  private readonly listRef = viewChild<ElementRef<HTMLElement>>('listRef');

  protected readonly tabListClasses = computed(() => {
    const variant = this.tabsContext?.variant() ?? 'underline';
    const fullWidth = this.tabsContext?.fullWidth() ?? false;
    const classes = ['iv-tab-list', `iv-tab-list--variant-${variant}`];

    if (fullWidth) {
      classes.push('iv-tab-list--full');
    }

    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }

    return classes.join(' ');
  });

  protected onListKeydown(event: KeyboardEvent): void {
    const container = this.listRef()?.nativeElement;
    if (!container) {
      return;
    }

    const enabledTabs = Array.from(
      container.querySelectorAll<HTMLButtonElement>('[role="tab"]:not([disabled])'),
    );
    if (enabledTabs.length === 0) {
      return;
    }

    const activeElement = container.ownerDocument.activeElement as HTMLButtonElement | null;
    const currentIndex = activeElement ? enabledTabs.indexOf(activeElement) : -1;
    let targetIndex = -1;

    switch (event.key) {
      case 'ArrowRight': {
        targetIndex = currentIndex >= 0 ? (currentIndex + 1) % enabledTabs.length : 0;
        break;
      }
      case 'ArrowLeft': {
        targetIndex =
          currentIndex >= 0
            ? (currentIndex - 1 + enabledTabs.length) % enabledTabs.length
            : enabledTabs.length - 1;
        break;
      }
      case 'Home': {
        targetIndex = 0;
        break;
      }
      case 'End': {
        targetIndex = enabledTabs.length - 1;
        break;
      }
    }

    if (targetIndex >= 0) {
      event.preventDefault();
      const targetTab = enabledTabs[targetIndex];
      targetTab.focus();
      targetTab.click();
    }
  }
}
