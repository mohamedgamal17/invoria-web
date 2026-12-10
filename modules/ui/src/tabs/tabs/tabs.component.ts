import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { IvBaseComponent } from '../../common';
import { IV_TABS_CONTEXT, type IvTabsContext } from '../tabs-context';
import type { IvTabsSize, IvTabsVariant, IvTabValue } from '../tabs.types';

let nextTabsInstanceId = 0;

/**
 * Controlled and lazy-capable tabs container (`iv-tabs`).
 * Coordinates `<iv-tab-list>`, `<iv-tab>`, and `<iv-tab-panel>` children via `IV_TABS_CONTEXT`.
 */
@Component({
  selector: 'iv-tabs',
  standalone: true,
  providers: [
    {
      provide: IV_TABS_CONTEXT,
      useFactory: (component: IvTabsComponent): IvTabsContext => component.context,
      deps: [IvTabsComponent],
    },
  ],
  templateUrl: './tabs.component.html',
  styleUrl: './tabs.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvTabsComponent extends IvBaseComponent {
  value = model<IvTabValue | null>(null);
  lazy = input<boolean>(false);
  keepAlive = input<boolean>(true);
  variant = input<IvTabsVariant>('underline');
  size = input<IvTabsSize>('md');
  fullWidth = input<boolean>(false);

  tabChange = output<IvTabValue>();

  private readonly instancePrefix = `iv-tabs-${++nextTabsInstanceId}`;
  private readonly activatedValues = signal<ReadonlySet<IvTabValue>>(new Set());

  readonly context: IvTabsContext = {
    activeValue: this.value.asReadonly(),
    lazy: this.lazy,
    keepAlive: this.keepAlive,
    variant: this.variant,
    size: this.size,
    fullWidth: this.fullWidth,
    selectTab: (nextValue: IvTabValue) => this.selectTab(nextValue),
    getTabId: (tabValue: IvTabValue) => `${this.instancePrefix}-tab-${String(tabValue)}`,
    getPanelId: (tabValue: IvTabValue) => `${this.instancePrefix}-panel-${String(tabValue)}`,
    hasBeenActivated: (tabValue: IvTabValue) => this.activatedValues().has(tabValue),
  };

  protected readonly tabsClasses = computed(() => {
    const classes = ['iv-tabs', `iv-tabs--variant-${this.variant()}`, `iv-tabs--size-${this.size()}`];
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });

  constructor() {
    super();

    effect(() => {
      const currentValue = this.value();
      if (currentValue !== null && currentValue !== undefined) {
        this.markActivated(currentValue);
      }
    });
  }

  selectTab(nextValue: IvTabValue): void {
    this.markActivated(nextValue);
    if (Object.is(this.value(), nextValue)) {
      return;
    }
    this.value.set(nextValue);
    this.tabChange.emit(nextValue);
  }

  private markActivated(tabValue: IvTabValue): void {
    if (this.activatedValues().has(tabValue)) {
      return;
    }
    this.activatedValues.update((existing) => {
      const nextSet = new Set(existing);
      nextSet.add(tabValue);
      return nextSet;
    });
  }
}
