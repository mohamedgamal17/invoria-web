import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ArrowRight, ChevronRight, LucideAngularModule, Truck } from 'lucide-angular';

import {
  IV_BUTTON_COMPONENTS,
  IV_CARD_COMPONENTS,
  IV_EMPTY_STATE_COMPONENTS,
  IV_PAGINATOR_COMPONENTS,
  IV_SKELETON_COMPONENTS,
  IV_TABLE_COMPONENTS,
  IvTooltipDirective,
  type IvPaginatorPageEvent,
} from '@invoria/ui';
import type { Supplier } from '@invoria/procurement/suppliers/models/supplier.entity';
import { DEFAULT_PAGE_SIZE_OPTIONS, type PaginatorPageEvent } from '@invoria/utils';

@Component({
  selector: 'app-supplier-list',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    IV_BUTTON_COMPONENTS,
    IV_CARD_COMPONENTS,
    IV_EMPTY_STATE_COMPONENTS,
    IV_PAGINATOR_COMPONENTS,
    IV_SKELETON_COMPONENTS,
    IV_TABLE_COMPONENTS,
    IvTooltipDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './supplier-list.component.html',
})
export class SupplierListComponent {
  suppliers = input.required<Supplier[]>();
  totalRecords = input.required<number>();
  first = input.required<number>();
  pageSize = input.required<number>();
  isListLoading = input.required<boolean>();
  pageSizeOptions = input<number[]>(DEFAULT_PAGE_SIZE_OPTIONS);

  readonly skeletonRows = computed(() =>
    Array.from({ length: Math.min(this.pageSize(), 10) }, (_, index) => index),
  );

  protected readonly arrowRightIcon = ArrowRight;
  protected readonly chevronRightIcon = ChevronRight;
  protected readonly truckIcon = Truck;

  viewSupplier = output<Supplier>();
  pageChange = output<PaginatorPageEvent>();
  clearFilters = output<void>();

  protected onPageChange(event: IvPaginatorPageEvent): void {
    this.pageChange.emit({
      first: event.first,
      rows: event.rows,
      page: event.page,
      pageCount: event.pageCount,
    });
  }
}
