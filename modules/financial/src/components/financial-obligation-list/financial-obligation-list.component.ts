import { DatePipe, DecimalPipe, SlicePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { ArrowRight, FileText, LucideAngularModule } from 'lucide-angular';
import {
  DEFAULT_CURRENCY_CODE,
  DEFAULT_PAGE_SIZE_OPTIONS,
  type FinancialObligation,
  type FinancialObligationStatus,
  financialObligationStatusLabel,
  type PaginatorPageEvent,
} from '@invoria/utils';
import {
  IV_BUTTON_COMPONENTS,
  IV_CARD_COMPONENTS,
  IV_EMPTY_STATE_COMPONENTS,
  IV_TABLE_COMPONENTS,
  IV_TAG_COMPONENTS,
  IvPaginatorComponent,
  IvSkeletonComponent,
  type IvPaginatorPageEvent,
} from '@invoria/ui';
import { financialObligationStatusTone } from '../financial-obligation-status';

@Component({
  selector: 'app-financial-obligation-list',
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
    IV_TAG_COMPONENTS,
    IvPaginatorComponent,
    IvSkeletonComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './financial-obligation-list.component.html',
})
export class FinancialObligationListComponent {
  obligations = input.required<FinancialObligation[]>();
  totalRecords = input.required<number>();
  first = input.required<number>();
  pageSize = input.required<number>();
  isListLoading = input.required<boolean>();
  entityPlural = input.required<string>();
  partyLabel = input.required<string>();
  sourceLabel = input.required<string>();
  sourceDisplayKey = input.required<'purchaseNumber' | 'orderNumber'>();
  viewLabel = input('View Details');
  pageSizeOptions = input<number[]>(DEFAULT_PAGE_SIZE_OPTIONS);
  currencyCode = input<string>(DEFAULT_CURRENCY_CODE);

  viewObligation = output<FinancialObligation>();
  pageChange = output<PaginatorPageEvent>();
  clearFilters = output<void>();

  protected readonly arrowRightIcon = ArrowRight;
  protected readonly fileIcon = FileText;

  protected readonly skeletonRows = computed(() => {
    const count = Math.min(Math.max(this.pageSize(), 3), 8);
    return Array.from({ length: count }, (_, rowIndex) => rowIndex);
  });

  statusLabel(status: FinancialObligationStatus): string {
    return financialObligationStatusLabel(status);
  }

  statusTone(status: FinancialObligationStatus): ReturnType<typeof financialObligationStatusTone> {
    return financialObligationStatusTone(status);
  }

  sourceDisplay(obligation: FinancialObligation): string {
    const source = obligation.source;
    return (
      (this.sourceDisplayKey() === 'purchaseNumber'
        ? source?.purchaseNumber
        : source?.orderNumber) ?? obligation.sourceId
    );
  }

  onPageChange(event: IvPaginatorPageEvent): void {
    this.pageChange.emit({
      first: event.first,
      rows: event.rows,
      page: event.page,
      pageCount: event.pageCount,
      totalRecords: event.totalRecords,
    });
  }
}
