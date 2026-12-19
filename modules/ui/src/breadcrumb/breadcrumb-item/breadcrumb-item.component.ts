import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { RouterLink, type Params } from '@angular/router';
import { ChevronRight, Ellipsis, LucideAngularModule } from 'lucide-angular';
import { IvBaseComponent } from '../../common';
import { IV_BREADCRUMB_CONTEXT, type IvBreadcrumbItemState } from '../breadcrumb-context';

const DEFAULT_STATE: IvBreadcrumbItemState = {
  visible: true,
  showSeparator: false,
  showEllipsisBefore: false,
  isLast: false,
};

/**
 * Composable item (`iv-breadcrumb-item`) inside `<iv-breadcrumb>`.
 * Accepts `routerLink`, `href`, `active`, or `disabled` and projects any label/icon content.
 */
@Component({
  selector: 'iv-breadcrumb-item',
  standalone: true,
  imports: [NgTemplateOutlet, RouterLink, LucideAngularModule],
  templateUrl: './breadcrumb-item.component.html',
  styleUrl: './breadcrumb-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'iv-breadcrumb__entry',
    role: 'listitem',
    '[attr.hidden]': 'state().visible ? null : ""',
  },
})
export class IvBreadcrumbItemComponent extends IvBaseComponent {
  private readonly breadcrumbContext = inject(IV_BREADCRUMB_CONTEXT, { optional: true });

  routerLink = input<string | readonly unknown[] | null>(null);
  queryParams = input<Params | null>(null);
  href = input<string | null>(null);
  active = input<boolean | null>(null);
  disabled = input<boolean>(false);

  itemClick = output<MouseEvent>();

  protected readonly chevronIcon = ChevronRight;
  protected readonly ellipsisIcon = Ellipsis;

  protected readonly separator = computed(() => this.breadcrumbContext?.separator() ?? 'chevron');

  protected readonly state = computed<IvBreadcrumbItemState>(
    () => this.breadcrumbContext?.getItemState(this) ?? DEFAULT_STATE,
  );

  protected readonly isCurrent = computed<boolean>(() => this.active() ?? this.state().isLast);

  protected onClick(event: MouseEvent): void {
    if (this.disabled()) {
      event.preventDefault();
      return;
    }
    this.itemClick.emit(event);
    this.breadcrumbContext?.notifyItemClick(this);
  }

  protected onExpandClick(): void {
    this.breadcrumbContext?.expandAll();
  }
}
