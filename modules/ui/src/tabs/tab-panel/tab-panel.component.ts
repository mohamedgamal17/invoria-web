import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  inject,
  input,
  TemplateRef,
} from '@angular/core';
import { IvBaseComponent } from '../../common';
import { IV_TABS_CONTEXT } from '../tabs-context';
import type { IvTabValue } from '../tabs.types';

/**
 * Tab content panel (`iv-tab-panel`) inside `<iv-tabs>`.
 * Supports `lazy` mounting (mounts on first activation when using `<ng-template #content>`
 * or standard projected content) and `keepAlive` state preservation.
 */
@Component({
  selector: 'iv-tab-panel',
  standalone: true,
  imports: [NgTemplateOutlet],
  templateUrl: './tab-panel.component.html',
  styleUrl: './tab-panel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvTabPanelComponent extends IvBaseComponent {
  value = input.required<IvTabValue>();
  contentTemplate = input<TemplateRef<void> | null>(null);

  private readonly projectedContentTemplate = contentChild<TemplateRef<void>>('content');
  private readonly tabsContext = inject(IV_TABS_CONTEXT, { optional: true });

  protected readonly effectiveContentTemplate = computed(
    () => this.contentTemplate() ?? this.projectedContentTemplate() ?? null,
  );

  protected readonly isActive = computed(() =>
    Object.is(this.tabsContext?.activeValue() ?? null, this.value()),
  );

  protected readonly shouldRender = computed(() => {
    if (this.isActive()) {
      return true;
    }

    const isLazy = this.tabsContext?.lazy() ?? false;
    const keepAlive = this.tabsContext?.keepAlive() ?? true;

    if (!keepAlive) {
      return false;
    }

    if (isLazy) {
      return this.tabsContext?.hasBeenActivated(this.value()) ?? false;
    }

    return true;
  });

  protected readonly resolvedPanelId = computed(
    () => this.domId() || this.tabsContext?.getPanelId(this.value()) || null,
  );

  protected readonly resolvedTabId = computed(
    () => this.tabsContext?.getTabId(this.value()) ?? null,
  );

  protected readonly panelClasses = computed(() => {
    const classes = ['iv-tab-panel'];
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });
}
