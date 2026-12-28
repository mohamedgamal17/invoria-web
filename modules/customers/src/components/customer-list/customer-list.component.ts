import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ArrowRight, LucideAngularModule, Users } from 'lucide-angular';

import {
  IV_BUTTON_COMPONENTS,
  IV_CARD_COMPONENTS,
  IV_EMPTY_STATE_COMPONENTS,
  IV_TABLE_COMPONENTS,
  IvPaginatorComponent,
  IvSkeletonComponent,
  IvTooltipDirective,
  type IvPaginatorPageEvent,
} from '@invoria/ui';
import type { Customer } from '@invoria/customers/models/customer.entity';
import { DEFAULT_PAGE_SIZE_OPTIONS, type PaginatorPageEvent } from '@invoria/utils';

@Component({
  selector: 'app-customer-list',
  standalone: true,
  imports: [
    DatePipe,
    LucideAngularModule,
    IV_BUTTON_COMPONENTS,
    IV_CARD_COMPONENTS,
    IV_EMPTY_STATE_COMPONENTS,
    IV_TABLE_COMPONENTS,
    IvPaginatorComponent,
    IvSkeletonComponent,
    IvTooltipDirective,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './customer-list.component.html',
})
export class CustomerListComponent {
  readonly customers = input.required<Customer[]>();
  readonly totalRecords = input.required<number>();
  readonly first = input.required<number>();
  readonly pageSize = input.required<number>();
  readonly isListLoading = input.required<boolean>();
  readonly pageSizeOptions = input<number[]>(DEFAULT_PAGE_SIZE_OPTIONS);

  readonly viewCustomer = output<Customer>();
  readonly pageChange = output<PaginatorPageEvent>();
  readonly clearFilters = output<void>();

  protected readonly arrowRightIcon = ArrowRight;
  protected readonly usersIcon = Users;

  protected readonly skeletonRows = computed(() => {
    const count = Math.min(Math.max(this.pageSize(), 3), 8);
    return Array.from({ length: count }, (_, index) => index);
  });

  protected onPageChange(event: IvPaginatorPageEvent): void {
    this.pageChange.emit({
      first: event.first,
      rows: event.rows,
      page: event.page,
    });
  }
}
