import { DatePipe, SlicePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { ArrowRight, LucideAngularModule, Undo2 } from 'lucide-angular';

import {
  IV_BUTTON_COMPONENTS,
  IV_CARD_COMPONENTS,
  IV_EMPTY_STATE_COMPONENTS,
  IV_TABLE_COMPONENTS,
  IV_TAG_COMPONENTS,
  IvPaginatorComponent,
  IvSkeletonComponent,
  type IvPaginatorPageEvent,
  type IvTagTone,
} from '@invoria/ui';
import type { Return } from '@invoria/sales/returns/models/return.entity';
import { returnTypeLabel } from '@invoria/sales/returns/models/return-type.enum';
import {
  ReturnStatus,
  returnStatusSeverity,
  returnStatusUserLabel,
} from '@invoria/sales/returns/models/return-status.enum';
import { DEFAULT_PAGE_SIZE_OPTIONS, type PaginatorPageEvent } from '@invoria/utils';

@Component({
  selector: 'app-return-list',
  standalone: true,
  imports: [
    DatePipe,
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
  templateUrl: './return-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReturnListComponent {
  readonly returns = input.required<Return[]>();
  readonly totalRecords = input.required<number>();
  readonly first = input.required<number>();
  readonly pageSize = input.required<number>();
  readonly isListLoading = input.required<boolean>();
  readonly pageSizeOptions = input<number[]>(DEFAULT_PAGE_SIZE_OPTIONS);

  readonly viewReturn = output<Return>();
  readonly pageChange = output<PaginatorPageEvent>();
  readonly clearFilters = output<void>();

  protected readonly arrowRightIcon = ArrowRight;
  protected readonly undoIcon = Undo2;

  protected readonly skeletonRows = computed(() => {
    const count = Math.min(Math.max(this.pageSize(), 3), 8);
    return Array.from({ length: count }, (_, rowIndex) => rowIndex);
  });

  protected readonly returnTypeLabel = returnTypeLabel;
  protected readonly returnStatusUserLabel = returnStatusUserLabel;

  protected returnStatusTone(status: ReturnStatus): IvTagTone {
    const severity = returnStatusSeverity(status);
    if (severity === 'warn') {
      return 'warning';
    }
    if (severity === 'success' || severity === 'info' || severity === 'danger') {
      return severity;
    }
    return 'neutral';
  }

  protected onPageChange(event: IvPaginatorPageEvent): void {
    this.pageChange.emit({
      first: event.first,
      rows: event.rows,
      page: event.page,
    });
  }
}
