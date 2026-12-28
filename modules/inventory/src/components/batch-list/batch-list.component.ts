import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import {
  IV_BUTTON_COMPONENTS,
  IV_CARD_COMPONENTS,
  IV_EMPTY_STATE_COMPONENTS,
  IV_PAGINATOR_COMPONENTS,
  IV_PROGRESS_BAR_COMPONENTS,
  IV_SKELETON_COMPONENTS,
  IV_TABLE_COMPONENTS,
  IV_TAG_COMPONENTS,
  type IvProgressBarTone,
  type IvTagTone,
} from '@invoria/ui';
import {
  DEFAULT_CURRENCY_CODE,
  DEFAULT_PAGE_SIZE_OPTIONS,
  formatCurrency,
  formatNumber,
  type PaginatorPageEvent,
} from '@invoria/utils';
import { Inbox, LucideAngularModule, Pencil } from 'lucide-angular';
import { BatchState, type Batch } from '../../models/batch.entity';

@Component({
  selector: 'app-batch-list',
  standalone: true,
  imports: [
    NgTemplateOutlet,
    LucideAngularModule,
    ...IV_BUTTON_COMPONENTS,
    ...IV_CARD_COMPONENTS,
    ...IV_EMPTY_STATE_COMPONENTS,
    ...IV_PAGINATOR_COMPONENTS,
    ...IV_PROGRESS_BAR_COMPONENTS,
    ...IV_SKELETON_COMPONENTS,
    ...IV_TABLE_COMPONENTS,
    ...IV_TAG_COMPONENTS,
  ],
  templateUrl: './batch-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BatchListComponent {
  batches = input<Batch[]>([]);
  totalRecords = input<number>(0);
  loading = input<boolean>(false);
  first = input(0);
  pageSize = input(25);
  pageSizeOptions = input<number[]>(DEFAULT_PAGE_SIZE_OPTIONS);
  currencyCode = input<string>(DEFAULT_CURRENCY_CODE);

  onPageChange = output<PaginatorPageEvent>();
  edit = output<Batch>();

  readonly editIcon = Pencil;
  readonly emptyIcon = Inbox;
  readonly skeletonRows = [1, 2, 3, 4];

  getAvailableQuantity(batch: Batch): number {
    return Math.max(batch.quantity - batch.reservedQuantity, 0);
  }

  getAvailabilityPercent(batch: Batch): number {
    if (batch.quantity <= 0) {
      return 0;
    }
    const availableQuantity = this.getAvailableQuantity(batch);
    return Math.round((availableQuantity / batch.quantity) * 100);
  }

  getAvailabilityTone(batch: Batch): IvProgressBarTone {
    if (batch.state === BatchState.Disabled) {
      return 'danger';
    }
    const percent = this.getAvailabilityPercent(batch);
    if (percent <= 0) {
      return 'danger';
    }
    if (percent < 25) {
      return 'warning';
    }
    return 'success';
  }

  getTagTone(state: BatchState): IvTagTone {
    switch (state) {
      case BatchState.Active:
        return 'success';
      case BatchState.Depleted:
        return 'neutral';
      case BatchState.Disabled:
        return 'danger';
      default:
        return 'info';
    }
  }

  formatPrice(amount: number): string {
    return formatCurrency(amount, this.currencyCode());
  }

  formatCount(value: number): string {
    return formatNumber(value);
  }
}
