import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';
import { IvBaseInteractiveComponent, type IvIcon } from '../../common';
import { IV_TABS_CONTEXT } from '../tabs-context';
import type { IvTabsSize, IvTabValue } from '../tabs.types';

const TAB_ICON_SIZES: Record<IvTabsSize, number> = {
  sm: 14,
  md: 16,
  lg: 18,
};

/**
 * Individual tab trigger (`iv-tab`) inside `<iv-tab-list>`.
 */
@Component({
  selector: 'iv-tab',
  standalone: true,
  imports: [LucideAngularModule],
  templateUrl: './tab.component.html',
  styleUrl: './tab.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.iv-tab-host--full]': 'isFullWidth()',
  },
})
export class IvTabComponent extends IvBaseInteractiveComponent {
  value = input.required<IvTabValue>();
  icon = input<IvIcon | null>(null);
  badge = input<string | number | null>(null);

  private readonly tabsContext = inject(IV_TABS_CONTEXT, { optional: true });

  protected readonly isActive = computed(() =>
    Object.is(this.tabsContext?.activeValue() ?? null, this.value()),
  );

  protected readonly isFullWidth = computed(() => this.tabsContext?.fullWidth() ?? false);

  protected readonly iconSize = computed(() => {
    const size = this.tabsContext?.size() ?? 'md';
    return TAB_ICON_SIZES[size];
  });

  protected readonly resolvedTabId = computed(
    () => this.domId() || this.tabsContext?.getTabId(this.value()) || null,
  );

  protected readonly resolvedPanelId = computed(
    () => this.tabsContext?.getPanelId(this.value()) ?? null,
  );

  protected readonly tabClasses = computed(() => {
    const variant = this.tabsContext?.variant() ?? 'underline';
    const size = this.tabsContext?.size() ?? 'md';
    const classes = ['iv-tab', `iv-tab--variant-${variant}`, `iv-tab--size-${size}`];

    if (this.isActive()) {
      classes.push('iv-tab--active');
    }

    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }

    return classes.join(' ');
  });

  protected onTabClick(event: MouseEvent): void {
    this.handleClick(event);
    if (this.isDisabled()) {
      return;
    }
    this.tabsContext?.selectTab(this.value());
  }
}
