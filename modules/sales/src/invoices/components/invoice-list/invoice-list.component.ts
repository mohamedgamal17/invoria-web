import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { DatePipe, DecimalPipe, SlicePipe } from '@angular/common';
import { ArrowRight, FileText, LucideAngularModule } from 'lucide-angular';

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
import {
  DEFAULT_CURRENCY_CODE,
  DEFAULT_PAGE_SIZE_OPTIONS,
  type PaginatorPageEvent,
} from '@invoria/utils';
import type { Invoice } from '@invoria/sales/invoices/models/invoice.entity';

@Component({
  selector: 'app-invoice-list',
  standalone: true,
  imports: [
    DatePipe,
    DecimalPipe,
    SlicePipe,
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
  templateUrl: './invoice-list.component.html',
})
export class InvoiceListComponent {
  protected readonly currencyCode = signal(DEFAULT_CURRENCY_CODE);
  readonly invoices = input.required<Invoice[]>();
  readonly totalRecords = input.required<number>();
  readonly first = input.required<number>();
  readonly pageSize = input.required<number>();
  readonly isListLoading = input.required<boolean>();
  readonly pageSizeOptions = input<number[]>(DEFAULT_PAGE_SIZE_OPTIONS);

  readonly viewInvoice = output<Invoice>();
  readonly pageChange = output<PaginatorPageEvent>();
  readonly clearFilters = output<void>();

  protected readonly arrowRightIcon = ArrowRight;
  protected readonly fileIcon = FileText;

  protected readonly skeletonRows = computed(() => {
    const count = Math.min(Math.max(this.pageSize(), 3), 8);
    return Array.from({ length: count }, (_, rowIndex) => rowIndex);
  });

  protected onPageChange(event: IvPaginatorPageEvent): void {
    this.pageChange.emit({
      first: event.first,
      rows: event.rows,
      page: event.page,
    });
  }
}
