import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  input,
  output,
  signal,
  TemplateRef,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ChevronRight, Ellipsis, LucideAngularModule } from 'lucide-angular';
import { IvBaseComponent } from '../common';
import type {
  IvBreadcrumbItem,
  IvBreadcrumbItemTemplateContext,
  IvBreadcrumbSeparator,
} from './breadcrumb.types';

type BreadcrumbEntry =
  | { readonly kind: 'item'; readonly item: IvBreadcrumbItem }
  | { readonly kind: 'ellipsis' };

/**
 * Navigation breadcrumb molecule (`iv-breadcrumb`).
 * Renders semantic `<nav><ol>` links via `RouterLink`, optional `home` root item,
 * configurable `separator` (`chevron` or `slash`), middle collapse via `maxItems`,
 * and custom `#item` / `#separator` templates.
 */
@Component({
  selector: 'iv-breadcrumb',
  standalone: true,
  imports: [NgTemplateOutlet, RouterLink, LucideAngularModule],
  templateUrl: './breadcrumb.component.html',
  styleUrl: './breadcrumb.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IvBreadcrumbComponent extends IvBaseComponent {
  items = input<readonly IvBreadcrumbItem[]>([]);
  home = input<IvBreadcrumbItem | null>(null);
  separator = input<IvBreadcrumbSeparator>('chevron');
  maxItems = input<number | null>(null);

  itemTemplate = input<TemplateRef<IvBreadcrumbItemTemplateContext> | null>(null);
  separatorTemplate = input<TemplateRef<void> | null>(null);

  itemClick = output<IvBreadcrumbItem>();

  private readonly projectedItemTemplate = contentChild<
    TemplateRef<IvBreadcrumbItemTemplateContext>
  >('item');
  private readonly projectedSeparatorTemplate = contentChild<TemplateRef<void>>('separator');

  protected readonly chevronIcon = ChevronRight;
  protected readonly ellipsisIcon = Ellipsis;
  private readonly expanded = signal(false);

  protected readonly effectiveItemTemplate = computed(
    () => this.itemTemplate() ?? this.projectedItemTemplate() ?? null,
  );

  protected readonly effectiveSeparatorTemplate = computed(
    () => this.separatorTemplate() ?? this.projectedSeparatorTemplate() ?? null,
  );

  protected readonly allItems = computed<readonly IvBreadcrumbItem[]>(() => {
    const homeItem = this.home();
    const trail = this.items();
    return homeItem ? [homeItem, ...trail] : trail;
  });

  protected readonly renderedEntries = computed<readonly BreadcrumbEntry[]>(() => {
    const all = this.allItems();
    const limit = this.maxItems();
    if (this.expanded() || limit === null || limit < 2 || all.length <= limit) {
      return all.map((item) => ({ kind: 'item', item }));
    }

    const tailCount = Math.max(1, limit - 1);
    const tail = all.slice(all.length - tailCount);
    return [
      { kind: 'item', item: all[0] },
      { kind: 'ellipsis' },
      ...tail.map((item) => ({ kind: 'item' as const, item })),
    ];
  });

  protected readonly breadcrumbClasses = computed(() => {
    const classes = ['iv-breadcrumb'];
    const extraClass = this.extraStyleClass();
    if (extraClass) {
      classes.push(extraClass);
    }
    return classes.join(' ');
  });

  protected onItemClick(item: IvBreadcrumbItem, event: MouseEvent): void {
    if (item.disabled) {
      event.preventDefault();
      return;
    }
    this.itemClick.emit(item);
  }

  protected expandAll(): void {
    this.expanded.set(true);
  }
}
