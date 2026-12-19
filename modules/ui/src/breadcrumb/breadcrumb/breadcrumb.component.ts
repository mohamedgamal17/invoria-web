import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  input,
  output,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { IvBaseComponent } from '../../common';
import {
  IV_BREADCRUMB_CONTEXT,
  type IvBreadcrumbContext,
  type IvBreadcrumbItemState,
} from '../breadcrumb-context';
import { IvBreadcrumbItemComponent } from '../breadcrumb-item/breadcrumb-item.component';
import type { IvBreadcrumbSeparator } from '../breadcrumb.types';

/**
 * Composable navigation breadcrumb container (`iv-breadcrumb`).
 * Compose with `<iv-breadcrumb-item>` children and optional `<iv-breadcrumb-separator>`.
 */
@Component({
  selector: 'iv-breadcrumb',
  standalone: true,
  templateUrl: './breadcrumb.component.html',
  styleUrl: './breadcrumb.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  providers: [
    {
      provide: IV_BREADCRUMB_CONTEXT,
      useFactory: (component: IvBreadcrumbComponent): IvBreadcrumbContext => component.context,
      deps: [IvBreadcrumbComponent],
    },
  ],
})
export class IvBreadcrumbComponent extends IvBaseComponent {
  separator = input<IvBreadcrumbSeparator>('chevron');
  maxItems = input<number | null>(null);

  itemClick = output<IvBreadcrumbItemComponent>();

  private readonly itemChildren = contentChildren(IvBreadcrumbItemComponent);
  private readonly expanded = signal(false);

  readonly context: IvBreadcrumbContext = {
    separator: this.separator,
    getItemState: (item: unknown) => this.resolveItemState(item as IvBreadcrumbItemComponent),
    expandAll: () => this.expanded.set(true),
    notifyItemClick: (item: unknown) => this.itemClick.emit(item as IvBreadcrumbItemComponent),
  };

  protected readonly breadcrumbClasses = computed(() => {
    const classes = ['iv-breadcrumb'];
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });

  private resolveItemState(item: IvBreadcrumbItemComponent): IvBreadcrumbItemState {
    const items = this.itemChildren();
    const total = items.length;
    const itemIndex = items.indexOf(item);
    if (itemIndex === -1) {
      return { visible: true, showSeparator: false, showEllipsisBefore: false, isLast: false };
    }

    const isLast = itemIndex === total - 1;
    const limit = this.maxItems();
    const shouldCollapse = !this.expanded() && limit !== null && limit >= 2 && total > limit;

    if (!shouldCollapse) {
      return {
        visible: true,
        showSeparator: itemIndex > 0,
        showEllipsisBefore: false,
        isLast,
      };
    }

    const tailCount = Math.max(1, limit - 1);
    const firstTailIndex = total - tailCount;
    const visible = itemIndex === 0 || itemIndex >= firstTailIndex;

    return {
      visible,
      showSeparator: itemIndex > 0 && itemIndex !== firstTailIndex,
      showEllipsisBefore: itemIndex === firstTailIndex,
      isLast,
    };
  }
}
