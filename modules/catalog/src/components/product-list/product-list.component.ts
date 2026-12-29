import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { ArrowRight, LucideAngularModule, Package, RotateCcw } from 'lucide-angular';
import {
  IV_BUTTON_COMPONENTS,
  IV_CARD_COMPONENTS,
  IV_EMPTY_STATE_COMPONENTS,
  IV_PAGINATOR_COMPONENTS,
  IV_SKELETON_COMPONENTS,
  IV_TABLE_COMPONENTS,
  IV_TAG_COMPONENTS,
  IvTooltipDirective,
  type IvPaginatorPageEvent,
  type IvTagTone,
} from '@invoria/ui';
import {
  DEFAULT_CURRENCY_CODE,
  DEFAULT_PAGE_SIZE_OPTIONS,
  formatCurrency,
  type PaginatorPageEvent,
} from '@invoria/utils';
import type { Product } from '@invoria/catalog/models/product.entity';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    DatePipe,
    LucideAngularModule,
    IvTooltipDirective,
    ...IV_CARD_COMPONENTS,
    ...IV_TABLE_COMPONENTS,
    ...IV_PAGINATOR_COMPONENTS,
    ...IV_SKELETON_COMPONENTS,
    ...IV_EMPTY_STATE_COMPONENTS,
    ...IV_TAG_COMPONENTS,
    ...IV_BUTTON_COMPONENTS,
  ],
  templateUrl: './product-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class ProductListComponent {
  protected readonly currencyCode = signal(DEFAULT_CURRENCY_CODE);
  protected readonly arrowRightIcon = ArrowRight;
  protected readonly emptyIcon = Package;
  protected readonly productIcon = Package;
  protected readonly resetIcon = RotateCcw;

  products = input.required<Product[]>();
  totalRecords = input.required<number>();
  first = input.required<number>();
  pageSize = input.required<number>();
  isListLoading = input.required<boolean>();
  pageSizeOptions = input<number[]>(DEFAULT_PAGE_SIZE_OPTIONS);

  readonly skeletonRows = computed(() =>
    Array.from({ length: Math.min(Math.max(this.pageSize(), 3), 8) }, (_, index) => index),
  );

  viewProduct = output<Product>();
  pageChange = output<PaginatorPageEvent>();
  clearFilters = output<void>();

  getStockSeverity(product: Product): 'success' | 'warn' | 'danger' {
    if (product.stock.actualQuantity === 0) return 'danger';
    if (product.stock.actualQuantity - product.stock.reservedQuantity <= 0) return 'warn';
    return 'success';
  }

  getStockTone(product: Product): IvTagTone {
    const severity = this.getStockSeverity(product);
    return severity === 'warn' ? 'warning' : severity;
  }

  stockStatusLabel(product: Product): string {
    if (product.stock.actualQuantity === 0) return 'Out of stock';
    const available = product.stock.actualQuantity - product.stock.reservedQuantity;
    if (available <= 0) return 'Fully reserved';
    return 'In stock';
  }

  formatQuantitySummary(actualQuantity: number, reservedQuantity: number): string {
    const available = actualQuantity - reservedQuantity;
    return `Actual ${actualQuantity}, Reserved ${reservedQuantity}, Available ${available}`;
  }

  availableQuantity(product: Product): number {
    return product.stock.actualQuantity - product.stock.reservedQuantity;
  }

  formatPrice(price: number): string {
    return formatCurrency(price, this.currencyCode());
  }

  onPageChange(event: IvPaginatorPageEvent): void {
    this.pageChange.emit({
      first: event.first,
      rows: event.rows,
      page: event.page,
      pageCount: event.pageCount,
    });
  }
}
